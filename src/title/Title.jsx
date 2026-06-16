import React from 'react';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';

const Title = ({ title, side }) => {
    return (
        <div className='py-7 space-y-1'>
            <div className='flex items-center justify-between'>
                <p className="font-bold text-2xl">{title}</p>
                <p className="underline text-sm flex items-center gap-1 text-amber-500 hover:text-slate-600">{side}<HiOutlineArrowNarrowRight size={20} /></p>
            </div>
            <div className='flex items-center'>
                <div className='border border-b-4 w-10 border-amber-500'></div>
                <div className='border border-b-0 w-full border-slate-300'></div>
            </div>
        </div>
    );
};

export default Title;