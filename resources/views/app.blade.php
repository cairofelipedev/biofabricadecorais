<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title inertia>Biofábrica de Corais</title>

    <!-- SEO Meta Tags -->
    <meta name="description" content="Biotecnologia e restauração de ecossistemas recifais #Adoteumcoral">
    <meta name="keywords" content="Biotecnologia e restauração de ecossistemas recifais #Adoteumcoral">
    <meta name="author" content="Cairo Codes">

    <!-- Open Graph Meta Tags -->
    <meta property="og:title" content="Biofábrica de Corais">
    <meta property="og:description" content="Biotecnologia e restauração de ecossistemas recifais #Adoteumcoral">
    <meta property="og:image" content="https://sitenovo.biofabricadecorais.com/logo.png">
    <meta property="og:url" content="https://sitenovo.biofabricadecorais.com/">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Biofábrica de Corais">


    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=MonteCarlo&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Montserrat+Alternates:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">

    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-18WC1B09LG"></script>
    <script>
        window.dataLayer = window.dataLayer || [];

        function gtag() {
            dataLayer.push(arguments);
        }
        gtag('js', new Date());

        gtag('config', 'G-18WC1B09LG');
    </script>
    <!-- Scripts -->
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
    @inertiaHead
</head>

<body class=" antialiased max-w-[100vw]">
    @inertia
</body>

</html>