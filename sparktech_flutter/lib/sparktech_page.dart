import 'package:flutter/material.dart';

// ─────────────────────────────────────────
//  SparkTech Color Tokens
// ─────────────────────────────────────────
class SparkColors {
  static const Color background = Color(0xFFF0E6D3);   // warm cream
  static const Color surface    = Color(0xFFE8D8C0);   // slightly darker cream
  static const Color divider    = Color(0xFFCFBFA8);   // soft divider
  static const Color orange     = Color(0xFFD4651A);   // brand orange
  static const Color orangeLight= Color(0xFFE8863A);   // lighter orange
  static const Color textDark   = Color(0xFF3A2510);   // dark brown text
  static const Color textMid    = Color(0xFF7A5C3A);   // medium brown
  static const Color textLight  = Color(0xFF9E7B55);   // light brown / muted
  static const Color iconBg     = Color(0xFF3A2510);   // dark circle for icons
}

// ─────────────────────────────────────────
//  Main SparkTech Page
// ─────────────────────────────────────────
class SparkTechPage extends StatelessWidget {
  const SparkTechPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: SparkColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: const [
            // ── Hero / Navbar placeholder ──
            _NavbarPlaceholder(),

            // ── Main content area ──
            _HeroSection(),

            // ── Footer ──
            _FooterSection(),
          ],
        ),
      ),
    );
  }
}

// ─────────────────────────────────────────
//  Navbar Placeholder
// ─────────────────────────────────────────
class _NavbarPlaceholder extends StatelessWidget {
  const _NavbarPlaceholder();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
      color: SparkColors.background,
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          // Logo
          Row(
            children: [
              Container(
                width: 32,
                height: 32,
                decoration: const BoxDecoration(
                  color: SparkColors.orange,
                  shape: BoxShape.circle,
                ),
                child: const Icon(Icons.bolt, color: Colors.white, size: 18),
              ),
              const SizedBox(width: 10),
              Text(
                'Spark Tech',
                style: TextStyle(
                  color: SparkColors.orange,
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                  letterSpacing: 0.3,
                ),
              ),
            ],
          ),

          // Nav links (desktop style)
          Wrap(
            spacing: 28,
            children: [
              _NavLink('Services'),
              _NavLink('About'),
              _NavLink('Contact'),
              _NavLink('Career'),
              _NavLink('Blogs'),
            ],
          ),

          // CTA button
          ElevatedButton(
            onPressed: () {},
            style: ElevatedButton.styleFrom(
              backgroundColor: SparkColors.orange,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 12),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(8),
              ),
              elevation: 0,
            ),
            child: const Text(
              'Get Started',
              style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14),
            ),
          ),
        ],
      ),
    );
  }
}

class _NavLink extends StatelessWidget {
  final String label;
  const _NavLink(this.label);

  @override
  Widget build(BuildContext context) {
    return Text(
      label,
      style: const TextStyle(
        color: SparkColors.textDark,
        fontSize: 14,
        fontWeight: FontWeight.w500,
      ),
    );
  }
}

// ─────────────────────────────────────────
//  Hero Section (placeholder content)
// ─────────────────────────────────────────
class _HeroSection extends StatelessWidget {
  const _HeroSection();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(horizontal: 48, vertical: 72),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Digital Marketing\nThat Drives Results',
            style: TextStyle(
              color: SparkColors.textDark,
              fontSize: 44,
              fontWeight: FontWeight.bold,
              height: 1.18,
              letterSpacing: -0.5,
            ),
          ),
          const SizedBox(height: 20),
          Text(
            'SparkTech helps businesses grow through thoughtful digital\n'
            'strategies, creative design, and reliable technology solutions.',
            style: TextStyle(
              color: SparkColors.textMid,
              fontSize: 16,
              height: 1.6,
            ),
          ),
          const SizedBox(height: 36),
          ElevatedButton(
            onPressed: () {},
            style: ElevatedButton.styleFrom(
              backgroundColor: SparkColors.orange,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(10),
              ),
              elevation: 0,
            ),
            child: const Text(
              'Get in Touch',
              style: TextStyle(fontWeight: FontWeight.w700, fontSize: 15),
            ),
          ),
        ],
      ),
    );
  }
}

// ─────────────────────────────────────────
//  Footer Section  ← matches your image
// ─────────────────────────────────────────
class _FooterSection extends StatelessWidget {
  const _FooterSection();

  @override
  Widget build(BuildContext context) {
    final isWide = MediaQuery.of(context).size.width > 700;

    return Column(
      children: [
        // ── Divider ──
        Container(
          height: 1,
          color: SparkColors.divider,
        ),

        // ── Main footer body ──
        Container(
          width: double.infinity,
          padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 48),
          color: SparkColors.background,
          child: isWide
              ? Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: const [
                    Expanded(flex: 3, child: _FooterBrand()),
                    SizedBox(width: 24),
                    Expanded(flex: 2, child: _FooterLinks()),
                    SizedBox(width: 24),
                    Expanded(flex: 3, child: _FooterContact()),
                  ],
                )
              : Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: const [
                    _FooterBrand(),
                    SizedBox(height: 36),
                    _FooterLinks(),
                    SizedBox(height: 36),
                    _FooterContact(),
                  ],
                ),
        ),

        // ── Bottom bar ──
        const _FooterBottom(),
      ],
    );
  }
}

// ─── Brand column ───
class _FooterBrand extends StatelessWidget {
  const _FooterBrand();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Logo row
        Row(
          children: [
            Container(
              width: 30,
              height: 30,
              decoration: const BoxDecoration(
                color: SparkColors.orange,
                shape: BoxShape.circle,
              ),
              child: const Icon(Icons.bolt, color: Colors.white, size: 16),
            ),
            const SizedBox(width: 10),
            const Text(
              'Spark Tech',
              style: TextStyle(
                color: SparkColors.orange,
                fontSize: 18,
                fontWeight: FontWeight.bold,
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),

        // Description
        const Text(
          'SparkTech helps businesses grow through thoughtful digital '
          'strategies, creative design, and reliable technology solutions. Our '
          'goal is to build meaningful online experiences that help brands '
          'connect with the right audience and achieve sustainable growth.',
          style: TextStyle(
            color: SparkColors.textMid,
            fontSize: 13.5,
            height: 1.65,
          ),
        ),
        const SizedBox(height: 24),

        // Social icons
        Row(
          children: [
            _SocialIcon(icon: Icons.location_on_outlined),
            const SizedBox(width: 14),
            _SocialIcon(icon: Icons.photo_camera_outlined), // Instagram placeholder
            const SizedBox(width: 14),
            _SocialIcon(icon: Icons.work_outline),          // LinkedIn placeholder
          ],
        ),
      ],
    );
  }
}

class _SocialIcon extends StatelessWidget {
  final IconData icon;
  const _SocialIcon({required this.icon});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 36,
      height: 36,
      decoration: BoxDecoration(
        border: Border.all(color: SparkColors.orange.withOpacity(0.45), width: 1.5),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Icon(icon, color: SparkColors.orange, size: 18),
    );
  }
}

// ─── Links column ───
class _FooterLinks extends StatelessWidget {
  const _FooterLinks();

  static const _links = ['Services', 'About', 'Contact', 'Career', 'Blogs'];

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Other Pages',
          style: TextStyle(
            color: SparkColors.orange,
            fontSize: 17,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 20),
        ..._links.map(
          (link) => Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: InkWell(
              onTap: () {},
              borderRadius: BorderRadius.circular(4),
              child: Text(
                link,
                style: TextStyle(
                  color: link == 'Blogs'
                      ? SparkColors.orange         // "Blogs" highlighted in orange
                      : SparkColors.textDark,
                  fontSize: 14,
                  fontWeight: FontWeight.w500,
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}

// ─── Contact column ───
class _FooterContact extends StatelessWidget {
  const _FooterContact();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Contact info',
          style: TextStyle(
            color: SparkColors.orange,
            fontSize: 17,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 20),

        _ContactRow(
          icon: Icons.email_outlined,
          text: 'sparktechdm@gmail.com',
        ),
        const SizedBox(height: 16),

        _ContactRow(
          icon: Icons.phone_outlined,
          text: '+91 8939892219',
        ),
        const SizedBox(height: 16),

        _ContactRow(
          icon: Icons.location_on_outlined,
          text: 'C1,\nHoney tone Apartments,\nshankarapuram 1st Street,\nChoolaimedu, Chennai 600094',
        ),
      ],
    );
  }
}

class _ContactRow extends StatelessWidget {
  final IconData icon;
  final String text;
  const _ContactRow({required this.icon, required this.text});

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Icon(icon, color: SparkColors.orange, size: 18),
        const SizedBox(width: 10),
        Expanded(
          child: Text(
            text,
            style: const TextStyle(
              color: SparkColors.textDark,
              fontSize: 13.5,
              height: 1.6,
            ),
          ),
        ),
      ],
    );
  }
}

// ─── Bottom bar ───
class _FooterBottom extends StatelessWidget {
  const _FooterBottom();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        border: Border(
          top: BorderSide(color: SparkColors.divider, width: 1),
        ),
        color: SparkColors.background,
      ),
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          // Left arrow button
          _CircleNavBtn(icon: Icons.arrow_back_ios_new, onTap: () {}),

          // Copyright
          const Text(
            '© 2026 Sparktech. All rights reserved.',
            style: TextStyle(
              color: SparkColors.textLight,
              fontSize: 12.5,
            ),
          ),

          // Right arrow button
          _CircleNavBtn(icon: Icons.arrow_forward_ios, onTap: () {}),
        ],
      ),
    );
  }
}

class _CircleNavBtn extends StatelessWidget {
  final IconData icon;
  final VoidCallback onTap;
  const _CircleNavBtn({required this.icon, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      customBorder: const CircleBorder(),
      child: Container(
        width: 40,
        height: 40,
        decoration: const BoxDecoration(
          color: SparkColors.iconBg,
          shape: BoxShape.circle,
        ),
        child: Icon(icon, color: Colors.white, size: 16),
      ),
    );
  }
}
