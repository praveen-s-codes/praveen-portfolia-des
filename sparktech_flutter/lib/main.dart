import 'package:flutter/material.dart';
import 'sparktech_page.dart';

void main() {
  runApp(const SparkTechApp());
}

class SparkTechApp extends StatelessWidget {
  const SparkTechApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'SparkTech',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFD4651A),
          brightness: Brightness.light,
        ),
        useMaterial3: true,
        fontFamily: 'Roboto',
      ),
      home: const SparkTechPage(),
    );
  }
}
