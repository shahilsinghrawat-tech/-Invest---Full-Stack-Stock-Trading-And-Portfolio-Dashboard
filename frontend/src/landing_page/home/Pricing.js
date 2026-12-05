import React from 'react';

function Price() {
    return (
        <div className='container mb-5'>
            <div className='row'>
                <div className='col-4'>
                    <h3 className='mb-3'>Unbeatable pricing</h3>
                    <p className='text-muted'>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='' style={{ textDecoration: "none" }}>Try Kite demo<i className="fa-solid fa-arrow-right m-1"></i></a>
                </div>
                <div className='col-2'></div>
                <div className='col-6'>
                    <div className='row text-center'>
                        <div className='col border p-3'>
                            <h3 className='mb-3'>₹0</h3>
                            <p>Free equity delivery <br/> and direct mutual funds</p>
                        </div>
                        <div className='col border p-3'>
                             <h3 className='mb-3'>₹20</h3>
                             <p>Intraday and <br/> F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Price;