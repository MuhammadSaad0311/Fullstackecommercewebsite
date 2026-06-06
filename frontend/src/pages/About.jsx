import React from 'react'
import Title from '../Components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../Components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Shopique is a modern e-commerce store that brings you the latest fashion collections.
              We focus on delivering high-quality products with a seamless shopping experience.
              Our platform is designed for easy navigation, secure checkout, and reliable delivery.
              Customer satisfaction and trust are at the heart of everything we do.</p>
          <p>Discover the latest trends with Shopique – your go-to fashion destination.
              Shop stylish collections with ease and enjoy a smooth shopping journey.
              Fast delivery, secure checkout, and a touch of style in every order.
              At Shopique, we make fashion simple, modern, and for everyone.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>At Shopique, our mission is to inspire confidence and style by delivering quality fashion that is accessible to everyone. We aim to create a seamless shopping experience where trend, comfort, and trust come together.</p>
        </div>
      </div>
      <div className=' text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>At Shopique, we are committed to delivering products that meet the highest standards of quality. Every item is carefully selected and inspected to ensure durability, comfort, and style. Our goal is to give you complete confidence in every purchase you make.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Shopping with Shopique is designed to be simple, fast, and stress-free. From easy navigation and secure checkout to reliable delivery, we make sure you enjoy a smooth and effortless shopping experience anytime, anywhere.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>At Shopique, we value every customer and strive to provide support that goes beyond expectations. Our dedicated team is always ready to assist with inquiries, resolve issues promptly, and ensure a shopping experience that feels personal, reliable, and satisfying.</p>
        </div>
      </div>
      <NewsletterBox/>
    </div>
  )
}

export default About
