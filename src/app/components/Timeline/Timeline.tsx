import React from "react";
import Image from "next/image";

export type TimelineItem = {
    title: string;
    description: string;
    date: string;
    logo?: string;
};

type Props = {
    items: TimelineItem[];
};

const Timeline: React.FC<Props> = ({ items }) => {
    return (
        <div className="experience-track">
            {items.map((item) => (
                <article
                    key={item.title}
                    className={`experience-card${item.logo ? " has-logo" : ""}`}
                >
                    {item.logo && (
                        <div className="experience-card-media">
                            <Image
                                src={item.logo}
                                alt=""
                                width={160}
                                height={160}
                                className="experience-card-logo"
                            />
                        </div>
                    )}
                    <div className="experience-card-content">
                        <div className="experience-card-heading">
                            <div>
                                <time>{item.date}</time>
                                <h3>{item.title}</h3>
                            </div>
                        </div>
                        <p>{item.description}</p>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default Timeline;