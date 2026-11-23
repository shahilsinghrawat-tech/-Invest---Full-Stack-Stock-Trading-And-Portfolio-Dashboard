import React from 'react';

function LeftSelection({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore,
}) {
    return ( 
        <div className='container p-5'>
            <div className='row align-items-center'>

                <div className='col-6'>
                    <img 
                    src={imageURL}
                    alt={productName}
                    className='img-fluid'
                    />
                </div>

                <div className='col-6 p-5 mt-5'>
                    <h1>{productName}</h1>

                    <p className='mt-3'>
                        {productDescription}
                    </p>

                    <div className='col-6 mt-5'>
                        <a href={tryDemo} style={{ textDecoration: "None" }}>Try Demo→</a>

                        <a href={learnMore} 
                        className="ms-5" style={{ textDecoration: "None", marginLeft: '50px'}}>
                            Learn More→
                        </a>

                    </div>

                    <div className='mt-4'>
                        <a href={googlePlay}>
                            <img src='media/images/googlePlayBadge.svg'
                            height="40"/>
                            
                        </a>

                        <a href={appStore}>
                            <img src='media/images/appstoreBadge.svg'
                            height="40" style={{marginLeft: "50px"}}/>
                        </a>
                    </div>
                    
                    
                </div>
            </div>
        </div>
     );
}

export default LeftSelection;