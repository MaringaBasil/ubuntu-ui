import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

const iconFontStyles = `@font-face {
  src: url(${require('react-native-vector-icons/Fonts/MaterialCommunityIcons.ttf')});
  font-family: MaterialCommunityIcons;
}`;

const style = document.createElement('style');
style.type = 'text/css';
if (style.styleSheet) {
  style.styleSheet.cssText = iconFontStyles;
} else {
  style.appendChild(document.createTextNode(iconFontStyles));
}

document.head.appendChild(style);

AppRegistry.registerComponent(appName, () => App);

AppRegistry.runApplication(appName, {
  rootTag: document.getElementById('root'),
});