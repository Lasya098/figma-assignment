import Header from "./Header";

const LayoutWrapper = ({ children }) => {
  return (
    <div className="min-h-screen bg-secondary">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-6">
        {children}
      </main>
    </div>
  );
};

export default LayoutWrapper;