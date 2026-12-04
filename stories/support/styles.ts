// Stock Carbon first, then the pixel layer on top: the same order an app uses.
import '@carbon/styles/css/styles.css';
// IBM Products (Side panel, Tearsheet, Coachmark), loaded after Carbon like an app would.
import '@carbon/ibm-products/css/index-without-carbon.css';
import '../../src/fonts.css';
// Self-hosted Plex, so previews and screenshot tests don't depend on IBM's font CDN.
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '../../src/styles/index.scss';
import './story.css';
