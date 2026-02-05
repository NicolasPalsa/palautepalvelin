import express from 'express';
import config from './config.json' with { type: "json" }
import feedback_mock from './feedback_mock.json' with { type: "json" }

const app = express();
const { host, port } = config
app.use(express.json())


app.get('/palaute', (req, res) => {
    res.json(feedback_mock)
});

app.get('/palaute/:id', (req, res) => {
    const result = []
    for (let person of feedback_mock) {
        if (person.id == req.params.id) {
            result.push(person)
        }
    }
    res.json(result)
})

app.post('/palaute/uusi', (req, res) => {
    const id = req.body.id
    const name = req.body.name
    const email = req.body.email
    const feedback = req.body.feedback

    if (id == undefined || name == undefined || email == undefined || feedback == undefined) {
        res.status(400).json({'viesti':'Virhe: Kaikkia tietoja ei annettu.'})
    }
    else {
        const uusi = {
            id: id,
            name: name,
            email: email,
            feedback: feedback
        }

        feedback_mock.push(uusi)

        res.json({'viesti': 'Työntekijä lisätty.'})
    }
})

app.put('/palaute/:id', (req, res) => {
    const toChange = req.params.id
    const name = req.body.name
    const email = req.body.email
    const feedback = req.body.feedback

    let onOlemassa = false

    for (let person of feedback_mock) {
        if (person.id == toChange) {
            person.name = name
            person.email = email
            person.feedback = feedback

            onOlemassa = true
        }
    }

    if (onOlemassa) {
        res.json({'viesti': 'Muokkaus tehty.'})
    }
    else {
        res.status(400).json({'viesti': 'Virhe: Annettua ID-numeroa ei ole olemassa.'})
    }
})

app.delete('/palaute/:id', (req, res) => {
    const poistettava = req.params.id;
    let onOlemassa = false;

    for (let i = 0; i < feedback_mock.length; i++) {
        if (feedback_mock[i].id == poistettava) {
            feedback_mock.splice(i, 1);
            onOlemassa = true;

            // korjaus indeksinumeroon poistamisen jälkeen, jotta ei hypätä yhden henkilön yli
            i--;
        }
    }

    if (onOlemassa) {
        res.json({'viesti': 'Työntekijä poistettu.'});
    }
    else {
        res.status(400).json({'viesti': 'Virhe: Annettua ID-numeroa ei ole olemassa.'});
    }
})
 
app.listen(port, host, () => console.log(`${host}:${port} kuuntelee...`));