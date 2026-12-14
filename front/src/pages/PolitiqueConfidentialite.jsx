export default function PolitiqueConfidentialite() {
    return (
        <main className="legal-page">
            <h1>Politique de confidentialité</h1>

            <section>
                <h2>Données collectées</h2>
                <p>Email, pseudo et mot de passe (hashé) lors de l'inscription.</p>
            </section>

            <section>
                <h2>Finalité</h2>
                <p>Ces données servent uniquement à créer et gérer ton compte.</p>
            </section>

            <section>
                <h2>Cookies et stockage local</h2>
                <p>
                    Un cookie d'authentification (httpOnly) est utilisé pour maintenir
                    ta connexion. Tes favoris sont stockés dans le navigateur
                    (localStorage). Aucun cookie publicitaire ou de suivi n'est utilisé.
                </p>
            </section>

            <section>
                <h2>Durée de conservation</h2>
                <p>Tes données sont conservées tant que ton compte existe.</p>
            </section>

            <section>
                <h2>Tes droits</h2>
                <p>
                    Tu peux demander l'accès, la rectification ou la suppression de tes
                    données en écrivant à delassus.t70@gmail.com.
                </p>
            </section>
        </main>
    );
}