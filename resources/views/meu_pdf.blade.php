<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Certificado</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            text-align: center;
            background-image: url('CertificadoA4.jpg');
            background-size: 100% 100%;
            background-position: center;
            background-repeat: no-repeat;
        }

        h1 {
            color: #4CAF50;
        }

        p,
        h2 {
            background-color: rgba(255, 255, 255, 0.8);
            display: inline-block;
            padding: 10px;
        }
    </style>
</head>

<body>
    <div class="bg">

    </div>
    <h1>Certificado de Conclusão</h1>
    <p>Este certificado é concedido a</p>
    <h2>{{ $nome }}</h2>
    <p>em reconhecimento pela conclusão do curso.</p>
</body>

</html>