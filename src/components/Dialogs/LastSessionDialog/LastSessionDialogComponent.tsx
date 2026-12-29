import * as React from "react";
import {Button, Checkbox, Classes, Dialog, HTMLTable, Intent} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";
import moment from "moment/moment";

import {AppStore} from "stores";
import type {SavedSession} from "stores/LastSession/SavedSessions";

import "./LastSessionDialogComponent.scss";

const MAX_NAMES = 2;

function countOf(count: number, noun: string): string {
    return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

function describeImages({images}: SavedSession): string {
    return images.length > MAX_NAMES ? `${images.slice(0, MAX_NAMES).join(", ")} and ${images.length - MAX_NAMES} more` : images.join(", ");
}

/** Asks whether to bring back a session that was open when CARTA was closed. */
export const LastSessionDialogComponent = observer(() => {
    const appStore = AppStore.Instance;
    const {offeredSessions, answerOffer} = appStore.lastSessionStore;
    const [selectedId, setSelectedId] = React.useState<string>();
    const [shouldRemember, setShouldRemember] = React.useState(false);
    const selected = offeredSessions.find(({id}) => id === selectedId) ?? offeredSessions[0];
    const hasChoice = offeredSessions.length > 1;

    return (
        <Dialog
            isOpen={offeredSessions.length > 0}
            title="Restore your last session?"
            icon="history"
            className={classNames("last-session-dialog", {[Classes.DARK]: appStore.isDarkTheme})}
            canOutsideClickClose={false}
            onClose={() => answerOffer(undefined, false)}
        >
            <div className={Classes.DIALOG_BODY} data-testid="last-session-dialog">
                <p>{hasChoice ? "These sessions were open when CARTA was closed." : "This session was open when CARTA was closed."}</p>
                <HTMLTable compact={true} interactive={hasChoice} className="last-session-table">
                    <tbody>
                        {offeredSessions.map(session => (
                            <tr key={session.id} className={hasChoice && session === selected ? "selected" : undefined} onClick={() => setSelectedId(session.id)} data-testid="last-session-row">
                                <td>
                                    <div className="session-images">{describeImages(session)}</div>
                                    <div className={Classes.TEXT_MUTED}>
                                        {countOf(session.images.length, "image")}, {countOf(session.numRegions, "region")}
                                    </div>
                                </td>
                                <td className="session-time">{moment(session.time).calendar(null, {sameDay: "[Today] HH:mm", lastDay: "[Yesterday] HH:mm", lastWeek: "D MMM HH:mm", sameElse: "D MMM YYYY"})}</td>
                            </tr>
                        ))}
                    </tbody>
                </HTMLTable>
            </div>
            <div className={classNames(Classes.DIALOG_FOOTER, "last-session-footer")}>
                <Checkbox label="Do not ask again" checked={shouldRemember} onChange={ev => setShouldRemember(ev.currentTarget.checked)} />
                <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                    <Button text="Start new" onClick={() => answerOffer(undefined, shouldRemember)} data-testid="last-session-start-new-button" />
                    <Button text="Restore" intent={Intent.PRIMARY} onClick={() => answerOffer(selected, shouldRemember)} data-testid="last-session-restore-button" />
                </div>
            </div>
        </Dialog>
    );
});
