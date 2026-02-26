function Layout({ children, activePage }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header activePage={activePage} />
            <main className="flex-grow pt-16">
                {children}
            </main>
            <Footer />
        </div>
    );
}