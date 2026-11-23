import React from 'react';

function RightSelection({
    imageURL,
    productName,
    productDescription,
    learnMore,
}) {
    return ( 
         <div className='container mt-5'>
            <div className='row align-items-center'>


                <div className='col-6 p-5 mt-5'>
                    <h1>{productName}</h1>

                    <p className='mt-3'>
                        {productDescription}
                    </p>

                    <div>

                        <a href={learnMore} 
                        style={{ textDecoration: "None" }}>
                            Learn More→
                        </a>

                    </div>
                    
                </div>

                <div className='col-6'>
                    <img 
                    src={imageURL}
                    />
                </div>

            </div>
        </div>
    );
}

export default RightSelection;