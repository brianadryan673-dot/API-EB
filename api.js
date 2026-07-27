const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({
        sucesso: true,
        mensagem: 'API do Exército Brasileiro está funcionando!'
    });
});

app.get('/consultar/:jogador', (req, res) => {

    const jogador = req.params.jogador;

    res.json({
        sucesso: true,
        jogador: jogador,
        patente: 'Recruta',
        nivel: 1
    });

});

app.listen(PORT, () => {
    console.log(`API iniciada na porta ${PORT}`);
});
