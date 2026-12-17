import React from "react";
import Button from "./Button";
import styles from "./calendarModal.module.css";

interface CalendarModalProps {
    calendarEvent: any;
    onClose: () => void;
    show: boolean;
}

const URL_PATTERN = /(https?:\/\/[^\s<>"']+)/g;

const isLink = (text: string) => /^https?:\/\//.test(text);

const linkify = (text: string) =>
    text.split(URL_PATTERN).map((part, index) =>
        isLink(part) ? (
            <a
                key={index}
                href={part}
                target="_blank"
                rel="noopener noreferrer"
            >
                {part}
            </a>
        ) : (
            part
        )
    );

const CalendarModal: React.FunctionComponent<CalendarModalProps> = (props) => {
    const { calendarEvent, onClose, show } = props;

    const joinEvent = (e) => {
        e.stopPropagation();
    };

    const description = calendarEvent?.extendedProps?.description
        ?.replace(/\r\n/g, "\n")
        .replace(/\\n/g, "\n");
    const location = calendarEvent?.extendedProps?.location;

    return (
        <>
            {show && calendarEvent && (
                <div className={styles.modal} onClick={onClose}>
                    <div
                        className={styles.modalContent}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.modalTitle}>
                            <h2 className={styles.modalH2}>
                                <span
                                    className={styles.titleIcon}
                                    aria-hidden="true"
                                >
                                    📅
                                </span>
                                <span>{calendarEvent.title}</span>
                            </h2>
                        </div>
                        <div className={styles.modalDescription}>
                            {description && (
                                <p className={styles.descriptionText}>
                                    {linkify(description)}
                                </p>
                            )}
                            {location && (
                                <p className={styles.location}>
                                    <span
                                        className={styles.inlineIcon}
                                        aria-hidden="true"
                                    >
                                        📍
                                    </span>
                                    <span>{linkify(location)}</span>
                                </p>
                            )}
                            <div className={styles.buttonBox}>
                                <Button
                                    handleClick={joinEvent}
                                    title="Join Meeting"
                                    href={location}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default CalendarModal;
