import "../style/style.css";
import mlh from "../assets/sponsors/mlh.svg";
import pure from "../assets/sponsors/pure-buttons.png";
import phone from "../assets/sponsors/slide-phone.png";


const sponsors = [
    { label: "Major League Hacking",image: mlh },
    { label: "Pure Buttons", image: pure },
];

const sponsor_rows = [2];

function chunk_sponsors(list, row_sizes) {
    let result = [];
    let index = 0;
    for (let size of row_sizes) {
        result.push(list.slice(index, index + size));
        index += size;
    }
    // in case of leftovers
    if (index < list.length) {
        result.push(list.slice(index));
    }
    return result;
}


function Sponsors() {
    const rows = chunk_sponsors(sponsors, sponsor_rows);
    return (
        <div className="sponsors-background">
            <div className="sponsors section">
                <div className="sponsors-text">
                    <h2>2027 Sponsors</h2>
                </div>
                <div className="sponsors-content">
                {rows.map((row, rowIndex) => (
                    <div className="sponsors-row" key={rowIndex}>
                        {row.map((sponsor, index) => {
                            const content = (
                                <div className="sponsor-box">
                                    <img
                                        src={sponsor.image}
                                        alt={sponsor.label}
                                        className="sponsor-image"
                                    />
                                </div>
                            );

                            return sponsor.link ? (
                                <a
                                    key={index}
                                    href={sponsor.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={sponsor.label}
                                >
                                    {content}
                                </a>
                            ) : (
                                <div key={index} role="img" aria-label={sponsor.label}>
                                    {content}
                                </div>
                            );
                        })}
                    </div>
                ))}
                    <img src={phone} alt="" className="sponsor-image" />
                </div>
                <div className="sponsors-text">
                    <div className="new-sponsors">
                        <p><strong>Is your company interested in sponsoring WiCHacks?</strong> &nbsp; Please email <a href="mailto:wichacks@rit.edu">wichacks@rit.edu</a> or view our <a href={`${import.meta.env.BASE_URL}2027WiCHacksSponsorshipPacket.pdf`}>2027 information packet</a>.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Sponsors;