import React from "react";

export function HomepageMain() {
    return (
        <section className="carta-home-main">
            <p>
                This is automatically generated documentation for the <a href="https://github.com/CARTAvis/carta-frontend">CARTA frontend component</a>.
                <br />
                The intended audience for this site is code snippet users and the CARTA development team.
            </p>
            <h2>Documentation for other CARTA components</h2>
            <ul>
                <li>
                    <a href="https://carta.readthedocs.io/">CARTA user manual</a> (for users)
                </li>
                <li>
                    <a href="https://cartavis.org/carta-backend">CARTA backend</a> (for the development team)
                </li>
                <li>
                    <a href="https://carta-protobuf.readthedocs.io/">CARTA interface control document</a> (for the development team)
                </li>
                <li>
                    <a href="https://carta-controller.readthedocs.io/">CARTA controller</a> (for system administrators)
                </li>
                <li>
                    <a href="https://carta-python.readthedocs.io/">CARTA Python scripting wrapper</a> (for users of the scripting interface)
                </li>
            </ul>
        </section>
    );
}
