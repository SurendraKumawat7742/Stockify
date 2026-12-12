import React from 'react';
import {render, screen} from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '../landing_page/home/Hero'

describe('Hero Component', ()=>{
    test('renders hero image', ()=>{
        render(<Home />);
        const heroImage = screen.getByAltText("Hero Image");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute('src', 'Images/homeHero.png');
    })
})
