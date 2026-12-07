function PrintUser({ user }) {
    return (
        <>
            {user
                .filter((val) => val === "Arham")
                .map((val, idx) => (
                    <h1 key={idx}>
                        {val}
                    </h1>
                ))}
        </>
    );
}

export default PrintUser;