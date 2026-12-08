import { projects } from "../projectarr";
import Button from "./Buttons";
import { useSpring, animated } from "@react-spring/web";
import { useInView } from "react-intersection-observer";
import "../assets/css/mywork.css";
import { colors } from "../GlobalStyles";

// Splits a project description into bullets at "." and highlights |marked| spans.
function Description({ text }: { text: string }) {
    return (
        <ul className="my-work-item-description">
            {text.split(".").map((line, index) => (
                <li key={index}>
                    {line.split("|").map((part, partIndex) =>
                        partIndex % 2 === 0 ? (
                            <span key={partIndex}>{part}</span>
                        ) : (
                            <span key={partIndex} className="highlighted">
                                {part}
                            </span>
                        )
                    )}
                </li>
            ))}
        </ul>
    );
}

export default function MyWork() {
    const [ref, inView] = useInView({
        // threshold: 0.125,
        threshold: 0.05,
        triggerOnce: true,
    });

    const props = useSpring({
        opacity: inView ? 1 : 0,
    });
    const textprops = useSpring({
        transform: inView ? "translateY(0px)" : "translateY(100px)",
    });

    const [featured, ...others] = projects;

    return (
        <animated.div id="my-work" ref={ref} style={props}>
            <p className="section-title">
                MY&nbsp;
                <span>WO</span>
                RK
            </p>
            <div
                id="new-project"
                className="text-black my-work-title p-5 flex flex-col rounded-xl mx-[5vw] mt-8"
                style={{ backgroundColor: colors.yellow }}
            >
                <p id="new-project-p" className="text-2xl font-bold">
                    FEATURED PROJECT
                </p>
                <div id="new-project-inner" className="flex flex-row justify-between items-center gap-[2vw]">
                    <div id="new-project-item" className="my-work-item w-[30%] bg-black p-4 text-white rounded-xl">
                        <div>{featured.picture && <img src={featured.picture} alt={featured.title} />}</div>
                        <div className="my-work-item-title">{featured.title}</div>
                        <div></div>
                        <Description text={featured.description} />
                        <Button href={featured.link1} text={featured.inprogress ? "In Progress" : "View Project"} />
                        {featured.sourceCode && (
                            <Button href={featured.sourceCode} text="View Source Code" className="srccode" />
                        )}
                    </div>
                    <div id="new-project-img-grid" className="grid grid-cols-2 gap-4 h-fit w-[70%] items-center">
                        {featured.screenshots?.map((shot) => (
                            <img key={shot.src} src={shot.src} alt={shot.alt} loading="lazy" />
                        ))}
                    </div>
                </div>
            </div>
            <animated.div style={textprops} id="my-work-items">
                {others.map((item, index) => {
                    return (
                        <div key={index} className="my-work-item">
                            <div>{item.picture && <img src={item.picture} alt={item.title} loading="lazy" />}</div>
                            <div className="my-work-item-title">{item.title}</div>
                            <div></div>
                            <Description text={item.description} />
                            {(item.link1 || item.inprogress) && (
                                <Button
                                    href={item.link1}
                                    text={item.inprogress ? "In Progress" : "View Project"}
                                />
                            )}
                            {item.sourceCode && (
                                <Button href={item.sourceCode} text="View Source Code" className="srccode" />
                            )}
                        </div>
                    );
                })}
            </animated.div>
        </animated.div>
    );
}
