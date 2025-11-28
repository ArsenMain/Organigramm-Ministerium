# Organigramm Bildungsministerium

## Vorraussetzungen
* [Node JS](https://nodejs.org/en/download)
* [PostgreSQL](https://www.postgresql.org/download/)
    * Ein PostgreSQL User mit superuser Rechten (um die Datenbank zu droppen/erstellen)
    * **Keine existierende PostgreSQL Datenbank mit dem Namen "ministerium"! Sonst wird sie beim Laufen von `schema.sql` gedroppt!**
    * **Kein existierender PostgreSQL User mit dem Namen "ministerium"! Sonst wird er beim Laufen von `schema.sql` gedroppt!**

# Anleitung
## Generation der Datenbank
```
psql -U yourUser -d yourDB -h yourHost -p port -f schema.sql
```
* -U -> PostgreSQL User mit superuser Rechten
* -d -> Eine existierende Datenbank, von der das Skript `schema.sql` ausgeführt werden kann
* -h -> IP Addresse des Gerätes mit dem PostgreSQL Server, zu dem man sich verbinden möchte
* -p -> Der Port, auf dem der PostgreSQL Server listened
* -f -> Die Datei, die für die Generation der Datenbank `ministerium` benötigt wird (in diesem Fall `schema.sql`)

## Generation des Organigramms
Eine .env.example ist im Repo inkludiert, die darstellt, welche Umgebungsvariablen gegeben werden müssen.
Um es zu verwenden:
    * .env.example zu .env umbennen
    * Variablen definieren
        * PORT zum Port des postgreSQL Servers
        * HOST zu dem man sich verbindet
        * DBUSER mit dem User, mit dem man die benötigten Queries ausführt
        * PASSWD ist das benötigte Passwort für den gegebenen DBUSER
Im Verzeichnis des Skripts und des Schemas müssen diese zwei Befehle auf der commandline ausgeführt werden:
```
npm install
node generate.js
```
`npm install` wird alle benötigten Module installieren. 


`node generate.js` Generiert eine PNG und SVG Datei der Hierarchie des Bildungsministeriums in der Datenbank.
**Im Fall, dass die SVG Datei die Namen der Nodes mit Image Viewer Software nicht anzeigt, bitte im Webbrowser besichtigen.**
