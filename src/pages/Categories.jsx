import { Link } from 'react-router-dom';
import "../style/style.css";
import CategoryBox from "../page_components/Category";
import balloon from "../assets/categories/balloon.PNG";
import heart from "../assets/categories/heart-sunglasses.png";
import lipgloss from "../assets/categories/lipgloss-phone.png";
import party from "../assets/categories/party-hat.png";
import pillows from "../assets/categories/pillows.png";
import popcorn from "../assets/categories/popcorn.png";

const past_categories = [
    { image: balloon, category: "WiC: Best Women and Gender Hack", description: "Best hack that promotes women and gender minorities." },
    { image: heart, category: "WiC: Best Accessible UI/UX", description: "Best UI/UX project with an emphasis on inclusivity/accessibility." },
    { image: lipgloss, category: "WiC: Best Hardware Hack", description: "Best hack which utilizes physical hardware." },
    { image: party, category: "WiC: Best Game Hack", description: "Best hack with gameplay." },
    { image: pillows, category: "WiC: Failure to Launch", description: "Best hack that didn't happen to work out in the end." },
    { image: popcorn, category: "WiC: Fan Favorite", description: "Best hack according to hackers." },
];

// map category boxes here
function Categories() {
    return (
        <div className="categories-background section">
            <div className="categories">
                <h2>2026 Categories</h2>
                <div className="categories-container">
                    {past_categories.map((cat, index) => (
                        <CategoryBox
                            key={index}
                            image={cat.image}
                            category={cat.category}
                            description={cat.description}
                        />
                    ))}
                </div>
                <div className="projects-text">
                    <div className="past-projects">
                        <p>Check out projects from last year on <a href="https://wichacks-26.devpost.com/?_gl=1*v4e3ds*_gcl_au*ODg4ODE5MDEyLjE3NzM4Njk4MzM.*_ga*NjU2MzQ5MjUuMTc3Mzg2OTgzMw..*_ga_0YHJK3Y10M*czE3NzQ0NzM2ODIkbzIkZzAkdDE3NzQ0NzM2ODIkajYwJGwwJGgw">Devpost!</a></p>
                    </div>
                </div>
            </div>
            {/* <div className="traver">MAGIC Spells Studio is looking for their next batch of Traver project entrepreneurs at WiCHacks this year. Interested? Find out more <a href={traver_pdf} target="_blank" rel="noopener noreferrer">here</a>.</div> */}
        </div>
    );
}

export default Categories;