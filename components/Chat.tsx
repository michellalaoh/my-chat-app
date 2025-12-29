import Link from "next/link";

type Props = {
  slug: string;
  name: string;
  lastMessage?: string;
  time?: string;
};

const Chat = ({ slug, name, lastMessage = "Tap to chat", time = "Now" }: Props) => {
  return (
    <Link href={`/chat/${slug}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div style={styles.container}>
        {/* Avatar */}
        <div style={styles.avatar}>
          {name.charAt(0)}
        </div>

        {/* Chat Info */}
        <div style={styles.info}>
          <div style={styles.topRow}>
            <span style={styles.name}>{name}</span>
            <span style={styles.time}>{time}</span>
          </div>

          <div style={styles.message}>
            {lastMessage}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Chat;

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    padding: "12px 16px",
    borderBottom: "1px solid #eee",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: "50%",
    background: "#4f46e5",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: 18,
    marginRight: 12,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  name: {
    fontWeight: 600,
    fontSize: 16,
  },
  time: {
    fontSize: 12,
    color: "#888",
  },
  message: {
    fontSize: 14,
    color: "#555",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
};
