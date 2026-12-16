import { GetStaticPaths, GetStaticProps, NextPage } from "next";
import { ComponentProps } from "react";

import { Meta } from "@/components/feature/meta";
import { fetchMember, fetchPartialMemberList } from "@/lib/cms/fetchMember";
import { fetchPaperIdListByAuthor } from "@/lib/cms/fetchPaper";
import { digestMarkdown } from "@/lib/digestMarkdown";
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

  const paperIds = memberData.author
    ? await fetchPaperIdListByAuthor(memberData.author.id)
    : [];

  return {
    props: { ...memberData, hasPapers: paperIds.length > 0 },
    revalidate: 60,
  };
};
