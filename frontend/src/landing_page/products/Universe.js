import React from 'react';

function Universe() {
        return (
                <div className='container mt-5 p-5'>
                        <div className='row text-center'>
                                <h2>The Zerodha Universe</h2>
                                <p>Extend your trading and investment experience even further with our partner platforms</p>

                                <div className='col-4 p-3 mt-5'>
                                        <img src="media/images/zerodhaFundhouse.png" height="40" />
                                        <p className='small text-muted m-2'>An asset management company focused on creating simple and transparent index funds, helping people invest easily and save for their financial goals.</p>
                                </div>
                                <div className='col-4 p-3 mt-5'>
                                        <img src="media/images/sensibullLogo.svg" height="40" />
                                        <p className='small text-muted m-2'>An options trading platform that helps traders create and analyze strategies, understand positions, and study important data such as Open Interest and FII/DII activity.</p>
                                </div>
                                <div className='col-4 p-3 mt-5'>
                                        <img src="media/images/smallcaseLogo.png" height="40" />
                                        <p className='small text-muted m-2'>An investment research platform that provides detailed insights into stocks, sectors, supply chains, and other important market information to help investors make informed decisions.</p>
                                </div>
                                <div className='col-4 p-3 mt-5'>
                                        <img src="media/images/streakLogo.png" height="40" />
                                        <p className='m-2 small text-muted'>A systematic trading platform that allows users to create, test, and backtest trading strategies without writing any code.</p>
                                </div>
                                <div className='col-4 p-3 mt-5'>
                                        <img src="media/images/smallcaseLogo.png " height="40" />
                                        <p className='m-2 small text-muted'>A thematic investing platform that lets investors invest in diversified baskets of stocks and ETFs based on different themes, strategies, or ideas.</p>
                                </div>
                                <div className='col-4 p-3 mt-5'>
                                        <img src="media/images/dittoLogo.png" height="40" />
                                        <p className='small m-2 text-muted'>A platform that provides personalized advice on life and health insurance, focusing on helping users choose suitable insurance without spam or mis-selling..</p>
                                </div>

                                <button
                                        className="p-2 btn btn-primary fs-5 mb-4 mt-5"
                                        style={{ width: "20%", margin: "0 auto" }}
                                >
                                        Signup Now
                                </button>
                        </div>
                </div>
        );
}

export default Universe;