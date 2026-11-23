import React from 'react';

function Awards() {
    return (
        <div className='container mt-5 p-5 text-center'>
            <div className='row'>
                <div className='col-lg-6 col-sm-12 p-5'>
                    <img src='media/images/largestBroker.svg' />
                </div>

                <div className='col-lg-6 col-sm-12 p-5'>
                    <h1>Largest stock broker in India</h1>
                    <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    <div className='row'>
                        <div className='col-6 p-4 mt-3'>
                            <ul>
                                <li className='m-3 text-nowrap'>Futures And Options</li>
                                <li className='m-3 text-nowrap'>Commodity derivatives</li>
                                <li className='m-3 text-nowrap'>Currency derivatives</li>
                            </ul>
                        </div>
                        <div className='col-6 p-4'>
                            <ul>
                                <li className='m-3 text-nowrap'>Stocks & IPOs</li>
                                <li className='m-3 text-nowrap'>Direct mutual funds
                                </li>
                                <li className='m-3 text-nowrap'>Bonds and Gov.Securities</li>
                            </ul>
                        </div>
                        <img src='media/images/pressLogos.png' alt='pressLogos image' style={{width:"90%"}}/>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Awards;