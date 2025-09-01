'use client';

import { Flip } from 'gsap/Flip';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useRouter } from 'next/navigation';
gsap.registerPlugin(Flip);

export const CAROUSEL_ITEMS = [
	{
		id: 1,
		title: 'Nebula Sync',
		type: 'personal',
		image: '/image-1.jpg',
	},
	{
		id: 2,
		title: 'Vortex Grid',
		type: 'client',
		image: '/image-2.jpg',
	},
	{
		id: 3,
		title: 'Echo Prism',
		type: 'personal',
		image: '/image-3.jpg',
	},
	{
		id: 4,
		title: 'Quantum Canvas',
		type: 'personal',
		image: '/image-5.jpg',
	},
	{
		id: 5,
		title: 'Lumen Arc',
		type: 'client',
		image: '/image-4.jpg',
	},
	{
		id: 6,
		title: 'Pulse Array',
		type: 'client',
		image: '/image-6.jpg',
	},
	{
		id: 7,
		title: 'Spectra Node',
		type: 'personal',
		image: '/image-7.jpg',
	},
];

const lerp = (a, b, n) => (1 - n) * a + n * b;

const isDesktop = () => !/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

export default function Home() {
	const items = useRef([]);
	const wrapper = useRef();
	const list = useRef();
	const itemWidth = useRef(0);
	const router = useRouter();

	const dispose = () => {
		gsap.set(items.current, {
			width: itemWidth.current,
			x: (i) => {
				return i * itemWidth.current;
			},
			// modifiers: {
			// 	x: (x) => {
			// 		const s = gsap.utils.wrap(-itemWidth.current, itemWidth.current, parseFloat(x));
			// 		return `${s}px`;
			// 	},
			// },
		});
	};

	const onResize = () => {
		itemWidth.current = isDesktop() ? (1 / 7) * window.innerWidth : (1 / 7) * window.innerWidth;
	};

	const onFlip = (e) => {
		e.preventDefault();
		const state = Flip.getState('.carousel__item');
		const flipItems = document.querySelectorAll('.carousel__item');

		flipItems.forEach((item) => {
			item.classList.add('--stacked--centered');
		});

		Flip.from(state, {
			absolute: true,
			scale: true,
			simple: true,
			duration: 1,
			stagger: 0.024,
			ease: 'expo.inOut',
			onStart: () => {
				gsap.to('.carousel__item-content', { opacity: 0, duration: 0.5, ease: 'expo.inOut' });
			},
			onComplete: () => {
				router.push('/list');
			},
		});
	};

	useEffect(() => {
		const state = Flip.getState('.carousel__item');
		const flipItems = document.querySelectorAll('.carousel__item');

		flipItems.forEach((item) => {
			item.classList.remove('--fixed');
		});

		Flip.from(state, {
			absolute: true,
			scale: true,
			simple: true,
			duration: 1.6,
			stagger: 0.05,
			ease: 'expo.inOut',
			onStart: () => {
				gsap.to('.carousel__item-content', { opacity: 1, duration: 0.5, delay: 1.6, ease: 'expo.inOut' });
			},
		});
	}, []);

	return (
		<main>
			<Link href='/list' className='btn-flip' onClick={onFlip}>
				List
			</Link>
			<div className='carousel__wrapper' ref={wrapper}>
				<div className='carousel__list' ref={list}>
					{CAROUSEL_ITEMS.map((p) => (
						<div
							className='carousel__item --fixed'
							key={p.id}
							data-item-active={p.id === 4}
							ref={(ref) => items.current.push(ref)}
						>
							<div className='carousel__item-content'>
								<div className='carousel__item-title'>{p.title}</div>
								<div className='carousel__item-type'>[ {p.type} ]</div>
							</div>
							<div className='carousel__item-image'>
								<div className='carousel__item-image-inner'>
									<Image
										src={p.image}
										alt=''
										fill
										style={{ objectFit: 'cover', objectPosition: 'center' }}
									/>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</main>
	);
}
