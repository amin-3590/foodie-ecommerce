'use client'

import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import Product from "./Product";
import Link from "next/link";

interface TabListType {
    tabList: string[];
    tabPanel: {
        id: number, name: string, price: number, primary_image: string,
        description: string, is_sale: boolean, sale_price: number, slug: string
    }[][]
}


export default function ProductTab({ tabList, tabPanel }: TabListType) {
    return (
        <Tabs selectedTabClassName={'active'}>
            <section className="food_section layout_padding-bottom">
                <div className="container">
                    <div className="heading_container heading_center">
                        <h2>
                            منو محصولات
                        </h2>
                    </div>

                    <TabList>
                        <ul className="filters_menu">
                            {tabList.map((item, index) => (
                                <Tab key={index}>{item}</Tab>
                            ))}
                        </ul>
                    </TabList>

                    <div className="filters-content">
                        {tabPanel.map((panel, index) => (
                            <TabPanel key={index}>
                                <div className="row grid">
                                    {panel.map(product => (
                                        <div key={product.id} className="col-sm-6 col-lg-4">
                                            <Product product={product} />
                                        </div>
                                    ))}
                                </div>
                            </TabPanel>
                        ))}

                    </div>
                    <div className="btn-box">
                        <Link href="/menu">
                            مشاهده بیشتر
                        </Link>
                    </div>
                </div>
            </section>
        </Tabs>
    );
}