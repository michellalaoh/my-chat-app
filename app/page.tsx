import Chat from "@/components/Chat";

const contacts = [
  { slug: "alice", name: "Alice" },
  { slug: "bob", name: "Bob" },
  { slug: "john", name: "John" },
];

const Page = () => {
  return (
    <div>
      <h1>Contacts</h1>

      {contacts.map((c) => (
        <Chat key={c.slug} slug={c.slug} name={c.name} />
      ))}
    </div>
  );
};

export default Page;
