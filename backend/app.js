const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/authRoutes'); 
const UtilisateurRoutes = require('./routes/utilisateurRoutes'); // ← IMPORTANT
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/auth', authRoutes); 

const disponibiliteRoutes = require('./routes/disponibiliteRoutes');
const eleveRoutes = require('./routes/eleveRoutes')
const moniteurRoutes = require('./routes/moniteurRoutes')
const seanceRoutes = require('./routes/seanceRoutes')

app.use('/api/utilisateur', UtilisateurRoutes); // ← IMPORTANT
app.use('/api/eleves', eleveRoutes)
app.use('/api/moniteurs', moniteurRoutes)
app.use('/api/seances', seanceRoutes)
app.use('/api/disponibilites', disponibiliteRoutes); // ← IMPORTANT
// Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
