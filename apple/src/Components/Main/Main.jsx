import React from 'react';

import mac from '../../images/home/mac-laptop.jpg';
import newIpad from '../../images/icons/new-ipad-logo.png';

import Youtube from '../Youtube/Youtube'


const  Main=()=>{
		return (	
		
			<>
			
				<section className="main-highlight-wrapper">
					<div className="container"> 
						<div className="row h-100 align-items-center justify-content-center text-center">
							<div className="col-12">
								<div className="main-image-wrapper">
									<img src={mac} alt="MacBook laptop"/>
								</div>
								

								<div className="product-title">
									Apple Events
								</div>

								<div className="brief-description">
									Watch online on 9/9 at 10 a.m. PT.
								</div>

								<div className="links-wrapper">
									<ul>
										<li><a href="#">Add to calendar</a></li>
										
									</ul> 
								</div>

								
							</div>				
						</div>

						

					</div>
				</section> 

				<section className="second-hightlight-wrapper">
					<div className="container"> 
						<div className="row h-100 align-items-center justify-content-center text-center">
							<div className="col-12">
								<div className="title-wraper">
									iPhone airpods
								</div> 

								<div className="description-wrapper">
									Pro performance and long life time
								</div>

								<div className="price-wrapper">
									From $24.95/mo. or $599 with trade‑in.
								</div>

								<div className="links-wrapper">
									<ul>
										<li><a href="">Learn more</a></li>
										<li><a href="">Buy</a></li>
									</ul> 
								</div>
							</div>				
						</div>
					</div>
				</section> 

				<section className="third-highlight-wrapper">
					<div className="container"> 
						<div className="row h-100 align-items-center justify-content-center text-center">
							<div className="col-12">
										<div className="title-wraper">
									iPhone 
								</div> 
								
								<div className="description-wrapper">
								Meet the iPhone 16 family 
								</div>
								<div className="links-wrapper">
									<ul>
										<li><a href="">Learn more</a></li>
										<li><a href="#">Shop iPhone</a></li>
									</ul> 
								</div>
								<div className="price-wrapper">
									Built for Apple Intelligence.
								</div>
							</div>				
						</div>
					</div>
				</section> 

				<section className="sixth-heghlight-wrapper">
					<div className="row">
						<div className="col-sm-12 col-m-6 col-lg-6 left-side-wrapper">
							<div className="left-side-inner-wrapper">
								<div className="model">
									16-inch model
								</div>

								<div className="product-title-small">
									MacBook Pro
								</div>

								<div className="description-wraper">
									The best for the brightest.
								</div>

								<div className="links-wrapper">
									<ul>
										<li><a href="">Learn more</a></li>
										<li><a href="">Buy</a></li>
									</ul> 
								</div>				
							</div>				
						</div>

						<div className="col-sm-12 col-m-6 col-lg-6 right-side-wrapper">
							<div className="right-side-inner-wrapper">
								<div className="top-logo-wrapper">
									<div className="logo-wrapper">
										<img src={newIpad} />
									</div>
								</div>

								<div className="description-wraper">
									Like a computer. Unlike any computer.
								</div>

								<div className="links-wrapper">
									<ul>
										<li><a href="">Learn more</a></li>
										<li><a href="">Buy</a></li>
									</ul> 
								</div>
							</div>			
						</div>

					</div>
				</section>
				<section className="sixth-heghlight-wrapper">
					<div className="row">
						<div className="col-sm-12 col-m-6 col-lg-6 left-side-wrapper">
							<div className="left-side-inner-wrapper">
			
								<div className="product-title-small">
									MacBook Pro
								</div>

								<div className="description-wraper">
									The best for the brightest.
								</div>

								<div className="links-wrapper">
									<ul>
										<li><a href="">Learn more</a></li>
										<li><a href="">Buy</a></li>
									</ul> 
								</div>				
							</div>				
						</div>

						<div className="col-sm-12 col-m-6 col-lg-6 right-side-wrapper">
							<div className="right-side-inner-wrapper">
								<div className="top-logo-wrapper">
									<div className="logo-wrapper">
										<img src={newIpad} />
									</div>
								</div>

								<div className="description-wraper">
									Like a computer. Unlike any computer.
								</div>

								<div className="links-wrapper">
									<ul>
										<li><a href="">Learn more</a></li>
										<li><a href="">Buy</a></li>
									</ul> 
								</div>
							</div>			
						</div>

					</div>
				</section>
				<section className="sixth-heghlight-wrapper">
					<div className="row">
						<div className="col-sm-12 col-m-6 col-lg-6 left-side-wrapper">
							<div className="left-side-inner-wrapper">
								<div className="model">
									16-inch model
								</div>

								<div className="product-title-small">
									MacBook Pro
								</div>

								<div className="description-wraper">
									The best for the brightest.
								</div>

								<div className="links-wrapper">
									<ul>
										<li><a href="">Learn more</a></li>
										<li><a href="">Buy</a></li>
									</ul> 
								</div>				
							</div>				
						</div>

						<div className="col-sm-12 col-m-6 col-lg-6 right-side-wrapper">
							<div className="right-side-inner-wrapper">
								<div className="top-logo-wrapper">
									<div className="logo-wrapper">
										<img src={newIpad} />
									</div>
								</div>

								<div className="description-wraper">
									Like a computer. Unlike any computer.
								</div>

								<div className="links-wrapper">
									<ul>
										<li><a href="">Learn more</a></li>
										<li><a href="">Buy</a></li>
									</ul> 
								</div>
							</div>			
						</div>

					</div>
				</section>

				<section className="youtubeVideosWrapper">
					
					<Youtube />

				</section>

				</>
			
		)		
	

}

export default Main;








	 