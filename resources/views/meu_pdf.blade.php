<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Certificado</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playwrite+CU:wght@100..400&display=swap" rel="stylesheet">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Playwrite+CU:wght@100..400&display=swap');

        html,
        body {
            height: 100%;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: 'Arial', sans-serif;
            text-align: center;
            background-image: url('{{ $backgroundImage }}');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            margin: 0;
            padding: 0;
        }

        .container {
            padding-top: 40%;
            text-align: center;
            color: white;
        }

        .nome {
            font-size: 30px;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="nome">
            <h1>{{ $nome }}</h1>
        </div>
        <div class="data">
            <h2>{{ $dataAtual }}</h2>
        </div>
        <div class="partner-id">
            <p>ID do Parceiro: {{ $partnerId }}</p>
        </div>
        <!-- <div class="partner-id">
            <p>ID back: {{ $backgroundImage }}</p>
        </div> -->
    </div>
</body>

</html>