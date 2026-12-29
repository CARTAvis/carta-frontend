import {Button, Classes, H6, Intent, PopoverNext} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {AppStore} from "stores";

import "./ScriptConnectionComponent.scss";

/** The last actions of the script, with a button that stops it. */
const ScriptConnectionContent = observer(() => {
    const {connection} = AppStore.Instance.scripting;
    const {actions, isStopped, name} = connection;
    return (
        <div className="script-connection-content" data-testid="script-connection-content">
            <H6 className={Classes.HEADING}>{isStopped ? "Scripts are stopped" : `${name || "A script"} is connected`}</H6>
            <p>{isStopped ? "Requests from scripts are refused." : "It can see and change this session."}</p>
            <div className="script-connection-actions" data-testid="script-connection-actions">
                {actions.map((item, i) => (
                    <div key={i}>
                        <span className={Classes.TEXT_MUTED}>{item.time.toLocaleTimeString()}</span>
                        <span>
                            {item.text}
                            {item.count > 1 && <span className={Classes.TEXT_MUTED}> ({item.count} times)</span>}
                        </span>
                    </div>
                ))}
            </div>
            {isStopped ? (
                <Button icon="play" text="Allow scripts again" onClick={() => connection.allow()} data-testid="allow-scripts-button" />
            ) : (
                <Button icon="stop" intent={Intent.DANGER} text="Stop" onClick={() => connection.stop()} data-testid="stop-scripts-button" />
            )}
        </div>
    );
});

/**
 * The sign that a script uses the session. It does not read the actions, because it would then be drawn again for each request, and slow
 * down the script.
 */
export const ScriptConnectionComponent = observer(() => {
    const {scripting, isDarkTheme} = AppStore.Instance;
    const {isShown, isStopped, isWorking} = scripting.connection;
    if (!isShown) {
        return null;
    }
    const [intent, icon, text] = isStopped ? ([Intent.DANGER, "disable", "Scripts stopped"] as const) : ([isWorking ? Intent.PRIMARY : Intent.NONE, "code", isWorking ? "Script working" : "Script connected"] as const);
    return (
        <PopoverNext className="script-connection" content={<ScriptConnectionContent />} placement="bottom-end" popoverClassName={classNames({[Classes.DARK]: isDarkTheme})}>
            <Button className="script-connection-button" variant="minimal" size="small" intent={intent} icon={icon} aria-label={text} data-testid="script-connection-button">
                <span className="script-connection-text">{text}</span>
            </Button>
        </PopoverNext>
    );
});
