import React, { useEffect, useState } from "react";
import "./style/style.css";
import { FaUser, FaBuilding, FaHandshake, FaShare } from "react-icons/fa";

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem("token");

                const res = await fetch("http://localhost:5000/api/dashboard", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                // Check if response is OK BEFORE calling .json()
                // This prevents the "<!DOCTYPE...is not valid JSON" error
                if (!res.ok) {
                    let errMsg = "Dashboard error";
                    try {
                        const errData = await res.json();
                        errMsg = errData.message || errMsg;
                    } catch {
                        errMsg = `Server returned status ${res.status}`;
                    }
                    throw new Error(errMsg);
                }

                const result = await res.json();
                setData(result);

            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) return <h3>Loading Dashboard...</h3>;

    if (error) return <h3 style={{ color: "red" }}>{error}</h3>;

    return (
        <div className="container">
            <h3 className="title">Sales Connect Dashboard</h3>

            <div className="sale-gird">
                <div className="sale-card1">
                    <div className="sale-info">
                        <h3>Users</h3>
                        <h3 className="icon"><FaUser /></h3>
                    </div>
                    <p className="title2">{data.users}</p>
                </div>

                <div className="sale-card">
                    <div className="sale-info">
                        <h3>Companies</h3>
                        <h3 className="icon"><FaBuilding /></h3>
                    </div>
                    <p className="title2">{data.companies}</p>
                </div>

                <div className="sale-card">
                    <div className="sale-info">
                        <h3>Deals</h3>
                        <h3 className="icon"><FaHandshake /></h3>
                    </div>
                    <p className="title2">{data.deals}</p>
                </div>

                <div className="sale-card">
                    <div className="sale-info">
                        <h3>Revenue</h3>
                        <h3 className="icon"><FaShare /></h3>
                    </div>
                    <p className="title2">${data.revenue}</p>
                </div>

            </div>{/* grid */}

        </div>
    );
};

export default Dashboard;