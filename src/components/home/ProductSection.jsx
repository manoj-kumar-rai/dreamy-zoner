import React from 'react'

const ProductSection = () => {
  return (
    <div className='container'>
        <div className='row'>
            <div className='col-12 p-5'>
                <img src='/media/images/products/MensSection.png' className='sect'/>
                <img src='/media/images/products/WomenSection.png' className='sect'/>
                <img src='/media/images/products/WomenSection.png' className='sect'/>
            </div>
            <div className='col-12 p-5'>
                <h3 className='innerDesign'>MENS COLLECTION</h3>
            </div>
            <div className='col-12'>
                <img src='/media/images/products/MensSection.png' className='prod'/>
                <img src='/media/images/products/WomenSection.png' className='prod'/>
                <img src='/media/images/products/WomenSection.png' className='prod'/>
                <img src='/media/images/products/WomenSection.png' className='prod'/>
            </div>
        </div>

    </div>
  )
}

export default ProductSection