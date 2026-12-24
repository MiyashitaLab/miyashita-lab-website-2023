import { GetStaticPaths, GetStaticProps, NextPage } from "next";
import { ComponentProps } from "react";

import { Meta } from "@/components/feature/meta";
import { fetchMember, fetchPartialMemberList } from "@/lib/cms/fetchMember";
import {
  fetchPaperIdListByAuthor,
  fetchPresentationMap,
} from "@/lib/cms/fetchPaper";
import { digestMarkdown } from "@/lib/digestMarkdown";
import { extractPaperIds, splitPaperCards } from "@/lib/paperCardMarkdown";
import { MemberDetail } from "src/components/page/memberDetail";

type Props = ComponentProps<typeof MemberDetail>;

const MemberDetailPage: NextPage<Props> = ({ ...props }) => {
  return (
    <>
      <Meta
        pageTitle={props.name}
        pageDescription={digestMarkdown(props.contentMd)}
        cardImage={props.thumbnailImg}
      />
      <MemberDetail {...props} />
    </>
  );
};

export default MemberDetailPage;

export const getStaticPaths: GetStaticPaths = async () => {
  const members = await fetchPartialMemberList();
  return {
    paths: members.map((member) => ({
      params: {
        slug: member.slug,
      },
    })),
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = params?.slug;

  const memberData = await fetchMember(slug as string).catch(() => {
    return undefined;
  });
  if (memberData === undefined) {
    return {
      notFound: true,
    };
  }

  const { achievementMd, ...member } = memberData;

  const [paperIds, presentations] = await Promise.all([
    member.author ? fetchPaperIdListByAuthor(member.author.id) : [],
    fetchPresentationMap(extractPaperIds(achievementMd)),
  ]);

  return {
    props: {
      ...member,
      hasPapers: paperIds.length > 0,
      achievementBlocks: splitPaperCards(achievementMd, presentations),
    },
    revalidate: 60,
  };
};
