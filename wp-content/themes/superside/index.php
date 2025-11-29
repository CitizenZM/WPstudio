<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
    <!-- Navigation -->
    <nav class="navbar-dark">
        <div class="container">
            <div class="nav-content">
                <div class="logo-dark">
                    <span class="logo-text-dark">Cell Digital</span>
                </div>
                <ul class="nav-links-dark">
                    <li><a href="#services">Services</a></li>
                    <li><a href="#customers">Work</a></li>
                    <li><a href="#platform">Platform</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                </ul>
                <a href="#contact" class="btn-lime">Get started</a>
            </div>
        </div>
    </nav>

    <!-- Hero Section with Background Video -->
    <section class="hero-dark hero-with-video">
        <div class="hero-video-bg">
            <img src="<?php echo get_template_directory_uri(); ?>/assets/Herobanner.gif" alt="Hero Background" class="hero-video">
        </div>
        <div class="hero-overlay"></div>
        <div class="container">
            <div class="hero-content-left">
                <h1 class="hero-title-dark">
                    Paid to Perform.<br>
                    Partners to<br>
                    <span class="highlight-lime">Scale.</span>
                </h1>
                <p class="hero-description-dark">
                    Scale your creative and growth bandwidth with performance-led Paid Media campaigns<br>
                    and Affiliate publisher engines. We build TikTok KOL momentum, conversion-first websites,<br>
                    and GMV-attributable affiliate loops—engineered to turn paid creatives into measurable revenue<br>
                    and activate publishers into high-ROI channels fast.
                </p>
                <div class="hero-cta-dark">
                    <a href="#contact" class="btn-lime btn-large">Start a Paid Media Campaign</a>
                    <a href="#platform" class="btn-outline-cream">Activate Your Affiliate Engine</a>
                </div>
                <p class="hero-trust">500+ Brands Served • 94% 3-Year ROI • 6mo Payback • 100K+ Projects Delivered</p>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-dark">
        <div class="container">
            <div class="stats-grid-dark">
                <div class="stat-item-dark">
                    <div class="stat-value-large">500+</div>
                    <div class="stat-label-cream">Brands served</div>
                </div>
                <div class="stat-item-dark">
                    <div class="stat-value-large">94%</div>
                    <div class="stat-label-cream">Three-year ROI</div>
                </div>
                <div class="stat-item-dark">
                    <div class="stat-value-large">6mo</div>
                    <div class="stat-label-cream">Average payback period</div>
                </div>
                <div class="stat-item-dark">
                    <div class="stat-value-large">100K+</div>
                    <div class="stat-label-cream">Projects delivered</div>
                </div>
            </div>
        </div>
    </section>

    <!-- Brands Section -->
    <section class="brands-section">
        <div class="container">
            <div class="brands-grid">
                <div class="brand-logo"><img src="<?php echo get_template_directory_uri(); ?>/assets/Meta.png" alt="Meta"></div>
                <div class="brand-logo"><img src="<?php echo get_template_directory_uri(); ?>/assets/shopify.png" alt="Shopify"></div>
                <div class="brand-logo"><img src="<?php echo get_template_directory_uri(); ?>/assets/tiktok.png" alt="TikTok"></div>
                <div class="brand-logo"><img src="<?php echo get_template_directory_uri(); ?>/assets/Meta.png" alt="Facebook"></div>
                <div class="brand-logo"><img src="<?php echo get_template_directory_uri(); ?>/assets/shopify.png" alt="Cisco"></div>
                <div class="brand-logo"><img src="<?php echo get_template_directory_uri(); ?>/assets/tiktok.png" alt="Salesforce"></div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section class="services-dark" id="services">
        <div class="container">
            <h2 class="section-title-cream">Services</h2>

            <div class="services-grid-large">
                <div class="service-card-dark">
                    <div class="service-number-lime">01</div>
                    <h3>Ad Creative</h3>
                    <p>High-performing paid ads built to hook and convert.</p>
                    <ul class="service-features">
                        <li>Social ads</li>
                        <li>Display campaigns</li>
                        <li>Deal creatives</li>
                        <li>Local offline formats</li>
                    </ul>
                </div>

                <div class="service-card-dark">
                    <div class="service-number-lime">02</div>
                    <h3>Design & Branding</h3>
                    <p>Creator-deployable identity systems for global consistency.</p>
                    <ul class="service-features">
                        <li>Brand identity</li>
                        <li>Logos</li>
                        <li>Lifestyle illustrations</li>
                        <li>Design frameworks</li>
                    </ul>
                </div>

                <div class="service-card-dark">
                    <div class="service-number-lime">03</div>
                    <h3>Video & Motion</h3>
                    <p>Short videos and motion storytelling built for TikTok and social funnels.</p>
                    <ul class="service-features">
                        <li>UGC short videos</li>
                        <li>Branded animations</li>
                        <li>Scroll-stop hooks</li>
                        <li>Creator script library</li>
                    </ul>
                </div>

                <div class="service-card-dark">
                    <div class="service-number-lime">04</div>
                    <h3>Web & Product Design</h3>
                    <p>Fast UX-first builds optimized for affiliate and paid traffic.</p>
                    <ul class="service-features">
                        <li>Landing pages</li>
                        <li>UX/UI audits</li>
                        <li>Page-speed tuning</li>
                        <li>Conversion path design</li>
                    </ul>
                </div>

                <div class="service-card-dark">
                    <div class="service-number-lime">05</div>
                    <h3>AI-Powered Creative</h3>
                    <p>AI-assisted creative automation with human strategy layer.</p>
                    <ul class="service-features">
                        <li>AI assets</li>
                        <li>3D GenAI</li>
                        <li>Automation workflows</li>
                        <li>Creator intelligence strategy</li>
                    </ul>
                </div>

                <div class="service-card-dark">
                    <div class="service-number-lime">06</div>
                    <h3>Content Production</h3>
                    <p>Stakeholder-ready campaign and pitch content at scale.</p>
                    <ul class="service-features">
                        <li>Copywriting</li>
                        <li>Presentations & reports</li>
                        <li>Creator briefs</li>
                        <li>Campaign narratives</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Customer Success Section -->
    <section class="customer-stories" id="customers">
        <div class="container">
            <h2 class="section-title-cream">Customer Success</h2>
            <div class="stories-grid">
                <div class="story-card">
                    <div class="story-image oyster-bg"></div>
                    <div class="story-content">
                        <h3>99 Ranch — Social-first relevance meets conversions</h3>
                        <p class="story-description">
                            <strong>Delivered:</strong><br>
                            TikTok street interview videos • Multi-cultural targeting narratives • Giveaway-led community loops
                        </p>
                        <p class="story-metrics">
                            <span>300% UGC engagement lift</span>
                            <span>Strong community resonance</span>
                        </p>
                        <p class="story-description">
                            <strong>Impact:</strong> Social-driven traffic
                        </p>
                    </div>
                </div>

                <div class="story-card">
                    <div class="story-image thomson-bg"></div>
                    <div class="story-content">
                        <h3>Alibaba — Seasonal KOL + publisher scaling</h3>
                        <p class="story-description">
                            <strong>Delivered:</strong><br>
                            Publisher mix expansion • Seasonal campaign assets • Fast KOL outreach
                        </p>
                        <p class="story-metrics">
                            <span>94% 3-year ROI maintained</span>
                            <span>Faster activation cycles</span>
                        </p>
                    </div>
                </div>

                <div class="story-card">
                    <div class="story-image satair-bg"></div>
                    <div class="story-content">
                        <h3>OhBeauty — Affiliate + TikTok purchase funnels</h3>
                        <p class="story-description">
                            <strong>Delivered:</strong><br>
                            TikTok KOL + UGC seeding • High-conversion web landing • CPA tier design
                        </p>
                        <p class="story-metrics">
                            <span>4x content capacity</span>
                            <span>60% faster time-to-market</span>
                        </p>
                        <p class="story-description">
                            <strong>Impact:</strong> Strong affiliate-driven DTC sales
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Platform Section -->
    <section class="platform-section-cream" id="platform">
        <div class="container">
            <div class="platform-content">
                <div class="platform-text">
                    <p class="label-dark">PLATFORM</p>
                    <h2 class="platform-title-dark">Built for modern creative + conversion teams</h2>
                    <p class="platform-description">
                        Everything you need to manage creative projects, activate publishers, and track performance.
                    </p>
                    <ul class="platform-features-list">
                        <li>Easy briefing & tracking</li>
                        <li>Publisher and creator activation loops</li>
                        <li>GMV attribution and CPA tiers</li>
                        <li>Multi-region execution hubs</li>
                        <li>Creator script library</li>
                        <li>Performance reporting</li>
                    </ul>
                    <a href="#" class="btn-dark">Explore Platform</a>
                </div>
                <div class="platform-visual">
                    <div class="platform-mockup">
                        <div class="mockup-header">
                            <div class="mockup-dots">
                                <span></span><span></span><span></span>
                            </div>
                            <div class="mockup-title">Platform Dashboard</div>
                        </div>
                        <div class="mockup-content">
                            <div class="mockup-sidebar"></div>
                            <div class="mockup-main">
                                <div class="mockup-card"></div>
                                <div class="mockup-card"></div>
                                <div class="mockup-card"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials-section">
        <div class="container">
            <h2 class="section-title-cream">Testimonials</h2>
            <div class="testimonials-grid">
                <div class="testimonial-card">
                    <p class="testimonial-text">
                        "Creative output built to revenue."
                    </p>
                </div>

                <div class="testimonial-card">
                    <p class="testimonial-text">
                        "Fast activation, clear hooks, real GMV impact."
                    </p>
                </div>

                <div class="testimonial-card">
                    <p class="testimonial-text">
                        "Volume, ROI clarity, no guesswork."
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Pricing Section -->
    <section class="pricing-section" id="pricing">
        <div class="container">
            <h2 class="section-title-cream">Pricing</h2>

            <div class="pricing-grid">
                <div class="pricing-card">
                    <h3>Starter</h3>
                    <p class="pricing-description">For teams kicking off paid and affiliate funnels</p>
                    <div class="pricing-cta">
                        <a href="#contact" class="btn-outline-cream">Get started</a>
                    </div>
                </div>

                <div class="pricing-card featured">
                    <div class="featured-badge">Most Popular</div>
                    <h3>Professional</h3>
                    <p class="pricing-description">For scaling TikTok KOL + affiliates</p>
                    <div class="pricing-cta">
                        <a href="#contact" class="btn-lime">Get started</a>
                    </div>
                </div>

                <div class="pricing-card">
                    <h3>Enterprise</h3>
                    <p class="pricing-description">For multi-market GMV engines</p>
                    <div class="pricing-cta">
                        <a href="#contact" class="btn-outline-cream">Contact sales</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section-dark" id="contact">
        <div class="container">
            <div class="cta-content-center">
                <h2 class="cta-title-large">
                    Ready to scale your creative team?
                </h2>
                <p class="cta-description">
                    Activate publishers, run Paid Media that performs, and turn content into measurable Affiliate GMV loops.
                </p>
                <a href="#" class="btn-lime btn-xlarge">Get Started Today</a>
                <p class="cta-note">Book a free consultation • No credit card required</p>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer-dark">
        <div class="container">
            <div class="footer-content-dark">
                <div class="footer-col">
                    <h4 class="footer-heading-cream">Services</h4>
                    <ul class="footer-links">
                        <li><a href="#services">Ad Creative</a></li>
                        <li><a href="#services">Design</a></li>
                        <li><a href="#services">Motion</a></li>
                        <li><a href="#services">Web</a></li>
                        <li><a href="#services">AI Creative</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4 class="footer-heading-cream">Company</h4>
                    <ul class="footer-links">
                        <li><a href="#customers">Customer Stories</a></li>
                        <li><a href="#platform">Platform</a></li>
                        <li><a href="#pricing">Pricing</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Blog</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4 class="footer-heading-cream">Resources</h4>
                    <ul class="footer-links">
                        <li><a href="#customers">Case Studies</a></li>
                        <li><a href="#">Help Center</a></li>
                        <li><a href="#">Creator Brief Library</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4 class="footer-heading-cream">Legal</h4>
                    <ul class="footer-links">
                        <li><a href="#">Privacy</a></li>
                        <li><a href="#">Terms</a></li>
                        <li><a href="#">Cookie Policy</a></li>
                    </ul>
                </div>
            </div>

            <div class="footer-bottom-dark">
                <p>&copy; 2025 Cell Digital. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <?php wp_footer(); ?>
</body>
</html>
