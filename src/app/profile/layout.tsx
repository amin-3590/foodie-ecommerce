import ListGroupsLinks from "./ListGroupLinks";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {

    return (
        <section className="profile_section layout_padding">
            <div className="container">
                <div className="row">
                    <div className="col-sm-12 col-lg-3">
                        <ListGroupsLinks />
                    </div>
                    <div className="col-sm-12 col-lg-9">
                        {children}
                    </div>
                </div>
            </div>
        </section>
    );
}
