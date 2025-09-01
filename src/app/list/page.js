'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { CAROUSEL_ITEMS } from '../page';
import { Flip } from 'gsap/Flip';
import gsap from 'gsap';
gsap.registerPlugin(Flip);

export default function List() {
	const items = useRef([]);

	useEffect(() => {
		const state = Flip.getState('.stack__item');
		const flipItems = document.querySelectorAll('.stack__item');

		flipItems.forEach((item) => {
			item.classList.remove('--stacked');
		});

		Flip.from(state, {
			absolute: true,
			scale: true,
			simple: true,
			duration: 2,
			stagger: 0.05,
			ease: 'expo.inOut',
		});
	}, []);

	return (
		<main>
			<div className='images__container'>
				{CAROUSEL_ITEMS.map((p) => (
					<div
						className='stack__item --stacked'
						key={p.id}
						data-item-active={p.id === 4}
						ref={(ref) => items.current.push(ref)}
					>
						<Image src={p.image} alt='' fill style={{ objectFit: 'cover', objectPosition: 'center' }} />
					</div>
				))}
			</div>
			<Link href='/' className='btn-flip'>
				Carousel
			</Link>
		</main>
	);
}
