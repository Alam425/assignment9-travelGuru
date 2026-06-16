import React from 'react';
import { FaFireAlt } from 'react-icons/fa';
import { IoCartOutline } from 'react-icons/io5';

const TopSellingProducts = () => {
    return (
        <div className='py-5'>
            <p className="text-4xl text-center my-5">Top Selling Products</p>
            <section>
                <div className="grid grid-cols-2 gap-5 justify-between items-center">
                    <section className='relative rounded-lg bg-white'>
                        <p className="absolute top-0 right-0 text-sm bg-red-500 text-white flex items-center p-1 rounded-bl-lg rounded-tr-lg"><FaFireAlt />Best Selling</p>
                        <section className='flex justify-between items-center'>
                            <div className="w-1/2">
                                <img className='rounded-lg bg-black w-full' src="../../src/assets/IMAGES/88_vkVdH1767248022.jpg.jpeg" alt="" />
                            </div>
                            <section className='space-y-3 w-1/2'>
                                <p className="text-2xl font-bold hover:text-orange-400">Deshi Mustard Oil 5 liter</p>
                                <p className="text-xl text-orange-400 font-bold">৳ 1150</p>
                                <section className='flex gap-2'>
                                    <button className="btn btn-outline text-orange-400 hover:text-white hover:bg-orange-400 bg-white"><IoCartOutline /> Add To Cart</button>
                                    <button className="btn text-white bg-orange-400 hover:bg-black"><IoCartOutline /> Buy Now</button>
                                </section>
                            </section>
                        </section>
                    </section>
                    <section className='relative rounded-lg bg-white'>
                        <p className="absolute top-0 right-0 text-sm bg-red-500 text-white flex items-center p-1 rounded-bl-lg rounded-tr-lg"><FaFireAlt />Best Selling</p>
                        <section className='flex justify-between items-center'>
                            <div className="w-1/2">
                                <img className='rounded-lg bg-black w-full' src="../../src/assets/IMAGES/55_CvT2N1767414529.jpg.jpeg" alt="" />
                            </div>
                            <section className='space-y-3 w-1/2'>
                                <p className="text-2xl font-bold hover:text-orange-400">Sundarban Honey 1kg</p>
                                <p className="text-xl text-orange-400 font-bold">৳ 2200</p>
                                <section className='flex gap-2'>
                                    <button className="btn btn-outline text-orange-400 hover:text-white hover:bg-orange-400 bg-white"><IoCartOutline /> Add To Cart</button>
                                    <button className="btn text-white bg-orange-400 hover:bg-black"><IoCartOutline /> Buy Now</button>
                                </section>
                            </section>
                        </section>
                    </section>
                    <section className='relative rounded-lg bg-white'>
                        <p className="absolute top-0 right-0 text-sm bg-red-500 text-white flex items-center p-1 rounded-bl-lg rounded-tr-lg"><FaFireAlt />Best Selling</p>
                        <section className='flex justify-between items-center'>
                            <div className="w-1/2">
                                <img className='rounded-lg bg-black w-full' src="../../src/assets/IMAGES/21_VvzII1767097227.jpg.jpeg" alt="" />
                            </div>
                            <section className='space-y-3 w-1/2'>
                                <p className="text-2xl font-bold hover:text-orange-400">Gawa Ghee 1kg</p>
                                <p className="text-xl text-orange-400 font-bold">৳ 1700</p>
                                <section className='flex gap-2'>
                                    <button className="btn btn-outline text-orange-400 hover:text-white hover:bg-orange-400 bg-white"><IoCartOutline /> Add To Cart</button>
                                    <button className="btn text-white bg-orange-400 hover:bg-black"><IoCartOutline /> Buy Now</button>
                                </section>
                            </section>
                        </section>
                    </section>
                    <section className='relative rounded-lg bg-white'>
                        <p className="absolute top-0 right-0 text-sm bg-red-500 text-white flex items-center p-1 rounded-bl-lg rounded-tr-lg"><FaFireAlt />Best Selling</p>
                        <section className='flex justify-between items-center'>
                            <div className="w-1/2">
                                <img className='rounded-lg bg-black w-full' src="../../src/assets/IMAGES/60_jt8PG1773222875.jpeg" alt="" />
                            </div>
                            <section className='space-y-3 w-1/2'>
                                <p className="text-2xl font-bold hover:text-orange-400">Lachcha Semai 1kg</p>
                                <p className="text-xl text-orange-400 font-bold">৳ 1300</p>
                                <section className='flex gap-2'>
                                    <button className="btn btn-outline text-orange-400 hover:text-white hover:bg-orange-400 bg-white"><IoCartOutline /> Add To Cart</button>
                                    <button className="btn text-white bg-orange-400 hover:bg-black"><IoCartOutline /> Buy Now</button>
                                </section>
                            </section>
                        </section>
                    </section>
                </div>
            </section>
        </div>
    );
};

export default TopSellingProducts;