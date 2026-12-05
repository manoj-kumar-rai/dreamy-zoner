import React from 'react'
import { IoLocationSharp } from "react-icons/io5";


const Footer = () => {
  return (
    <footer className='foot'>
        <div className='container row-12 mt-5'>
          <div className='row'>
        <div className='col mt-5'>Dreamy Zoner
          <img src='/media/images/logos/DreamyZonerLogo.jpeg' className='footerLogo'/>
          <div className='mt-4'> 
            <IoLocationSharp />
            374/32 Purani Ghiyai, Saadatganj, Lucknow 226003</div>
          <div className='mt-5'>contact@dreamyzoner.com</div>
          <div className='mt-5'>+91 8303294966</div>

        </div>


        <div className='col mt-5'>
          CATEGORIES
          <ul className='list-unstyled'>
            <li className='mt-5'>Men</li>
            <li className='mt-5'>Women</li>
            <li className='mt-5'>Couples</li>
            <li className='mt-5'>Deals</li>
          </ul>
          </div>
        <div className='col mt-5'>
          INFORMATION
          <ul className='list-unstyled'>
            <li className='mt-5'>Privacy Policy</li>
            <li className='mt-5'>Exchange & Return Policy</li>
            <li className='mt-5'>Terms & Condition</li>
            <li className='mt-5'>Shipping & Delivery Policy</li>
          </ul>
          </div>
        <div className='col mt-5'>
          USEFUL LINKS
          <ul className='list-unstyled mt-5'>
            <li className='mt-5'>About Us</li>
            <li className='mt-5'>Contact Us</li>
          </ul>
          </div>
        <div className='col mt-5'>
          NEWSLETTER SIGNUP
          <ul className='list-unstyled'>
            <li className='mt-5'>Subscribe to our newsletter and get latest updates</li>
          </ul>
          </div>
        </div>
        </div>
    </footer>
  )
}

export default Footer