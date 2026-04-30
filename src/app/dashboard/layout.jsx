import Header from "../Header"

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="fluid-container pt-16">{children}</main>
    </>
  );
}
