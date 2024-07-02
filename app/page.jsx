import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Find related portraits</h1>
      <p>A research page for exploring related portraits and their origins.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Catalogue data still beats any search result.</small></p>
    </main>
  );
}
