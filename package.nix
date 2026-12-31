{
  lib,
  buildNpmPackage,
  importNpmLock,
  makeWrapper,
  makeFontsConf,
  nodejs,
  chromium,
  liberation_ttf,
}:
let
  packageJson = lib.importJSON ./package.json;
in
buildNpmPackage {
  pname = "homepage";
  inherit (packageJson) version;
  inherit nodejs;

  src = lib.fileset.toSource {
    root = ./.;
    fileset = lib.fileset.unions [
      ./.eslintrc.json
      ./components
      ./lib
      ./next-i18next.config.js
      ./next.config.js
      ./package-lock.json
      ./package.json
      ./pages
      ./public
      ./styles
    ];
  };

  npmDeps = importNpmLock { npmRoot = ./.; };
  npmConfigHook = importNpmLock.npmConfigHook;

  nativeBuildInputs = [ makeWrapper ];

  env = {
    PUPPETEER_SKIP_DOWNLOAD = "true";
    NEXT_TELEMETRY_DISABLED = "1";
  };

  dontStrip = true;
  dontPatchELF = true;

  installPhase = ''
    runHook preInstall

    app=$out/share/homepage
    mkdir -p $app $out/bin
    cp -r .next/standalone/. $app/
    cp -r .next/static $app/.next/static
    cp -r public/. $app/public/
    rm -rf $app/.next/cache
    ln -s /var/cache/homepage $app/.next/cache

    makeWrapper ${lib.getExe nodejs} $out/bin/homepage \
      --add-flags $app/server.js \
      --set NODE_ENV production \
      --set NEXT_TELEMETRY_DISABLED 1 \
      --set-default PUPPETEER_EXECUTABLE_PATH ${lib.getExe chromium} \
      --set-default FONTCONFIG_FILE ${makeFontsConf { fontDirectories = [ liberation_ttf ]; }}

    runHook postInstall
  '';

  meta = {
    description = "Personal homepage of Stephane Gelibert";
    homepage = "https://stephanegelibert.com";
    license = lib.licenses.mit;
    mainProgram = "homepage";
    platforms = lib.platforms.linux;
  };
}
