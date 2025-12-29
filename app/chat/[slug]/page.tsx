import ChatUI from "@/components/ChatUI";


type Props = {
    params: Promise<{
      slug: string;
    }>;
  };
  
  const ChatPage = async ({ params }: Props) => {
    const { slug } = await params;
    
    return (
      <div style={{ height: "100vh" }}>
        <ChatUI slug={slug} />
      </div>
    );
  };
  
  export default ChatPage;
  