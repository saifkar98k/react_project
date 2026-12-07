
import { useState, useEffect, useRef } from "react";
import "./Homepage.css";

function Generator() {

    const [key, updatekey] = useState("");
    const [numeric, updatenumeric] = useState(false);
    const [length, updatelength] = useState(8);

    const passwordRef = useRef(null);

    function copyPassword() {
        passwordRef.current.select();
        navigator.clipboard.writeText(key);
    }

    function generatekey(length, numeric) {
        let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

        if (numeric) {
            characters += "0123456789";
        }

        let password = "";

        for (let i = 0; i < length; i++) {
            let randomIndex = Math.floor(
                Math.random() * characters.length
            );
            password += characters[randomIndex];
        }

        return password;
    }

    useEffect(() => {
        updatekey(generatekey(length, numeric));
    }, [length, numeric]);

    return (
        <div className="page">
            <div className="container">

                <h1>Password Generator</h1>
                <p className="subtitle">
                    Create a secure password in seconds
                </p>

                <div className="password-box">
                    <input
                        className="password-input"
                        type="text"
                        value={key}
                        placeholder="Generated Password"
                        readOnly
                        ref={passwordRef}
                    />

                    <button
                        type="button"
                        className="copy-btn"
                        onClick={copyPassword}
                    >
                        Copy
                    </button>
                </div>

                <div className="settings">

                    <label className="option">
                        <span>Include Numbers</span>
                        <input
                            type="checkbox"
                            checked={numeric}
                            onChange={(e) =>
                                updatenumeric(e.target.checked)
                            }
                        />
                    </label>

                    <div className="length-section">
                        <div className="length-heading">
                            <label>Password Length</label>
                            <span className="length-value">{length}</span>
                        </div>

                        <input
                            className="length-slider"
                            type="range"
                            min="8"
                            max="32"
                            value={length}
                            onChange={(e) =>
                                updatelength(Number(e.target.value))
                            }
                        />
                    </div>

                </div>

                <p className="footer-text">
                    Customize your password to your preference.
                </p>

            </div>
        </div>
    );
}

export default Generator;
