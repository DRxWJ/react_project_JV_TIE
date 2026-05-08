import  "/Users/Wajdi/Documents/web/JV/react_project/src/inside.css";
function Trailer({ x, y }) {
    return (
        <div className="trailer" style={{ width: "100%" }}>
            <h2>Trailer {y}</h2>
            <iframe
                src={x}
                frameBorder="0"
                height="506px"
                width="100%"
            ></iframe>
        </div>
    );
}

export default Trailer;