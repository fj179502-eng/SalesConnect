import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./style/style.css";
import { FaUser, FaTachometerAlt, FaRegCircle, FaUserFriends, FaBuilding, FaHandshake, FaMoneyBill, FaChartArea, FaInbox, FaAnchor, FaTasks, FaBell, FaRegFile, FaTag, FaBriefcase } from "react-icons/fa";
const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    const closeSidebar = () => {
        if (setSidebarOpen) setSidebarOpen(false);
    }
    const [isCompanyOpen, setIsCompanyOpen] = useState("");
    const [isDealOpen, setIsDealOpen] = useState("");
    const [isTransactionOpen, setIsTransactionOpen] = useState("");
    const [isContactOpen, setIsContactOpen] = useState("");
    const [isChatOpen, setIsChatOpen] = useState("");
    const [isChatParticipantOpen, setIsChatParticipantOpen] = useState("");
    const [isMessageOpen, setIsMessageOpen] = useState("");
    const [isActivityLogOpen, setIsActivityLogOpen] = useState("");
    const [isTaskOpen, setIsTaskOpen] = useState("");
    const [isNotificationOpen, setIsNotificationOpen] = useState("");
    const [isFileOpen, setIsFileOpen] = useState("");
    const [isTagOpen, setIsTagOpen] = useState("");
    const [isDealTagOpen, setIsDealTagOpen] = useState("");

    const toggelComapny = () => {
        setIsCompanyOpen(!isCompanyOpen);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);

    }
    const toggelDeal = () => {
        setIsDealOpen(!isDealOpen);
        setIsCompanyOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }
    const toggelTransaction = () => {
        setIsTransactionOpen(!isTransactionOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelContact = () => {
        setIsContactOpen(!isContactOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelChat = () => {
        setIsChatOpen(!isChatOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelChatParticipant = () => {
        setIsChatParticipantOpen(!isChatParticipantOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelMessage = () => {
        setIsMessageOpen(!isMessageOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelActivityLog = () => {
        setIsActivityLogOpen(!isActivityLogOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelTask = () => {
        setIsTaskOpen(!isTaskOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelNotification = () => {
        setIsNotificationOpen(!isNotificationOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelFile = () => {
        setIsFileOpen(!isFileOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsTagOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelTag = () => {
        setIsTagOpen(!isTagOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsDealTagOpen(false);
    }

    const toggelDealTag = () => {
        setIsDealTagOpen(!isDealTagOpen);
        setIsCompanyOpen(false);
        setIsDealOpen(false);
        setIsTransactionOpen(false);
        setIsContactOpen(false);
        setIsChatOpen(false);
        setIsChatParticipantOpen(false);
        setIsMessageOpen(false);
        setIsActivityLogOpen(false);
        setIsTaskOpen(false);
        setIsNotificationOpen(false);
        setIsFileOpen(false);
        setIsTagOpen(false);
    }

    return (
        <>
            {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

            <div className={`sidebar ${sidebarOpen ? "Open" : "close"}`}>
                <div className="sidebar-menu">
                    <div className="menu-item">
                        <Link to="/dashboard" onClick={closeSidebar}> <span className="icon"> <FaTachometerAlt /></span> Dashboard</Link>
                    </div>

                    <div className="menu-item dropdown-toggle" onClick={toggelComapny}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaBuilding /></span> Company</Link>
                    </div>
                    {isCompanyOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="/add-company" onClick={closeSidebar}>
                                    <span className="icon"><FaRegCircle /></span> Add Company
                                </Link>
                            </div>
                            <div className="dropdown-item">
                                <Link to="/view-company" onClick={closeSidebar}>
                                    <span className="icon"><FaRegCircle /></span> View Company
                                </Link>
                            </div>
                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggelDeal}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaHandshake /></span> Deal</Link>
                    </div>
                    {isDealOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="/add-deal" onClick={closeSidebar}>
                                    <span className="icon"><FaRegCircle /></span> Add Deal
                                </Link>
                            </div>
                            <div className="dropdown-item">
                                <Link to="/view-deal" onClick={closeSidebar}>
                                    <span className="icon"><FaRegCircle /></span> View Deal
                                </Link>
                            </div>
                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggelTransaction}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaMoneyBill /></span> Transaction</Link>
                    </div>
                    {isTransactionOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="/add-transaction" onClick={closeSidebar}>
                                    <span className="icon"><FaRegCircle /></span> Add Transaction
                                </Link>
                            </div>
                            <div className="dropdown-item">
                                <Link to="/view-transaction" onClick={closeSidebar}>
                                    <span className="icon"><FaRegCircle /></span> View Transaction
                                </Link>
                            </div>
                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggelContact}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaUser /></span> Contact</Link>
                    </div>
                    {isContactOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="/add-contact" onClick={closeSidebar}>
                                    <span className="icon"><FaRegCircle /></span> Add Contact
                                </Link>
                            </div>
                            <div className="dropdown-item">
                                <Link to="/view-contact" onClick={closeSidebar}>
                                    <span className="icon"><FaRegCircle /></span> View Conact
                                </Link>
                            </div>
                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggelChat}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaChartArea /> </span>Chat </Link>
                    </div>

                    {isChatOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="add-chat" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>Add Chat </Link>
                            </div>


                            <div className="dropdown-item">
                                <Link to="view-chat" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>View Chat </Link>
                            </div>

                        </div>
                    )}


                    <div className="menu-item dropdown-toggle" onClick={toggelChatParticipant}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaUserFriends /> </span>Chat Participant </Link>
                    </div>

                    {isChatParticipantOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="add-chatParticipant" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>Add ChatParticipant </Link>
                            </div>


                            <div className="dropdown-item">
                                <Link to="view-chatParticipant" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>View ChatParticipant </Link>
                            </div>

                        </div>
                    )}


                    <div className="menu-item dropdown-toggle" onClick={toggelMessage}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaInbox /> </span>Message </Link>
                    </div>

                    {isMessageOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="add-message" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>Add Message </Link>
                            </div>


                            <div className="dropdown-item">
                                <Link to="view-message" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>View Message </Link>
                            </div>

                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggelActivityLog}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaAnchor /> </span>Activity Log </Link>
                    </div>

                    {isActivityLogOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="add-activitylogs" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>Add Activity Log </Link>
                            </div>


                            <div className="dropdown-item">
                                <Link to="view-activitylogs" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>View Activity Log </Link>
                            </div>

                        </div>
                    )}


                    <div className="menu-item dropdown-toggle" onClick={toggelTask}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaTasks /> </span>Task </Link>
                    </div>

                    {isTaskOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="add-task" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>Add Task </Link>
                            </div>


                            <div className="dropdown-item">
                                <Link to="view-task" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>View Task </Link>
                            </div>

                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggelNotification}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaBell /> </span>Notification </Link>
                    </div>

                    {isNotificationOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="add-notification" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>Add Notificaton </Link>
                            </div>
                            <div className="dropdown-item">
                                <Link to="view-notification" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>View Notification </Link>
                            </div>

                        </div>
                    )}


                    <div className="menu-item dropdown-toggle" onClick={toggelFile}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaRegFile /> </span>File </Link>
                    </div>

                    {isFileOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="add-file" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>Add File </Link>
                            </div>
                            <div className="dropdown-item">
                                <Link to="view-file" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>View File </Link>
                            </div>

                        </div>
                    )}


                    <div className="menu-item dropdown-toggle" onClick={toggelTag}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaTag /> </span>Tag </Link>
                    </div>

                    {isTagOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="add-tag" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>Add Tag </Link>
                            </div>
                            <div className="dropdown-item">
                                <Link to="view-tag" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>View Tag </Link>
                            </div>

                        </div>
                    )}

                    <div className="menu-item dropdown-toggle" onClick={toggelDealTag}>
                        <Link to="#" onClick={closeSidebar}> <span className="icon"><FaBriefcase /> </span>Deal Tag </Link>
                    </div>

                    {isDealTagOpen && (
                        <div className="dropdown-context open">
                            <div className="dropdown-item">
                                <Link to="add-dealtag" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>Add DealTag </Link>
                            </div>
                            <div className="dropdown-item">
                                <Link to="view-dealtag" onClick={closeSidebar}> <span className="icon"> <FaRegCircle /> </span>View DealTag </Link>
                            </div>

                        </div>
                    )}

                    <div className="menu-item">
                        <Link to="/Chat" onClick={closeSidebar}> <span className="icon"> <FaTachometerAlt /></span> Chat</Link>
                    </div>

                </div>
            </div>

        </>
    )
}
export default Sidebar;