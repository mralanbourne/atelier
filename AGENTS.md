# Atelier distribution

This repository publishes the website, signed launcher catalog and verified releases.
Never put private source, issue archives, credentials, signing keys or delivery keys in this repository.

## Disaster recovery

Restore this repository together with the owner's private source repository. Use the private recovery
kit and its START.txt, then follow recovery/README.md in the source checkout. A Git clone alone does
not include release files, Actions secrets, Pages configuration or deploy keys. Restore signed runtime
catalogs before the two newest stable application releases. Keep older Git tags as history.
Never import private branches or archived pull refs into this repository. Leave Actions disabled during
the initial import. Verify the public update key, the signed launcher catalog, the Pages domain and
both release manifests before handing the service back to users. Use the regular delivery workflow
for subsequent releases. Never publish an unprotected test executable.
