import { useEffect } from 'react';
import { Route, Routes } from 'react-router';
import HomePage from './components/layout/HomePage';
import JsonFormatter from './features/json-formatter/JsonFormatter';
import { useAppStore } from './stores/app.store';
import Base64Converter from './features/base64-converter/Base64Converter';
import UrlEncoder from './features/url-encoder/UrlEncoder';
import UuidGenerator from './features/uuid-generator/UuidGenerator';
import TimestampConverter from './features/timestamp-converter/TimestampConverter';
import ColorConverter from './features/color-converter/ColorConverter';
import TextCaseConverter from './features/text-case-converter/TextCaseConverter';
import PasswordGenerator from './features/password-generator/PasswordGenerator';
import RegexTester from './features/regex-tester/RegexTester';
import MarkdownPreviewer from './features/markdown-previewer/MarkdownPreviewer';
import HtmlFormatter from './features/html-formatter/HtmlFormatter';
import CssFormatter from './features/css-formatter/CssFormatter';
import JwtDecoder from './features/jwt-decoder/JwtDecoder';
import CronGenerator from './features/cron-generator/CronGenerator';
import JsonToTypescript from './features/json-to-typescript/JsonToTypescript';
import ApiRequestBuilder from './features/api-request-builder/ApiRequestBuilder';
import JsonMockDataGenerator from './features/json-mock-data-generator/JsonMockDataGenerator';
import SqlFormatter from './features/sql-formatter/SqlFormatter';
import JsonSchemaGenerator from './features/json-schema-generator/JsonSchemaGenerator';
import OpenApiViewer from './features/openapi-viewer/OpenApiViewer';
import CssToScssConverter from './features/css-to-scss/CssToScssConverter';
import HttpHeadersAnalyzer from './features/http-headers-analyzer/HttpHeadersAnalyzer';
import HtmlToJsxPage from './features/html-to-jsx-converter/HtmlToJsxPage';
import ColorStudioPage from './features/color-studio/ColorStudioPage';
import DependencyAnalyzerPage from './features/dependency-analyzer/DependencyAnalyzerPage';

function App() {
  const loadSettings = useAppStore((state) => state.loadSettings);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/json-formatter" element={<JsonFormatter />} />
      <Route path="/base64-converter" element={<Base64Converter />} />
      <Route path="/url-encoder" element={<UrlEncoder />} />
      <Route path="/uuid-generator" element={<UuidGenerator />} />
      <Route path="/timestamp-converter" element={<TimestampConverter />} />
      <Route path="/color-converter" element={<ColorConverter />} />
      <Route path="/text-case-converter" element={<TextCaseConverter />} />
      <Route path="/password-generator" element={<PasswordGenerator />} />
      <Route path="/regex-tester" element={<RegexTester />} />
      <Route path="/markdown-previewer" element={<MarkdownPreviewer />} />
      <Route path="/html-formatter" element={<HtmlFormatter />} />
      <Route path="/css-formatter" element={<CssFormatter />} />
      <Route path="/jwt-decoder" element={<JwtDecoder />} />
      <Route path="/cron-generator" element={<CronGenerator />} />
      <Route path="/json-to-typescript" element={<JsonToTypescript />} />
      <Route path="/api-request-builder" element={<ApiRequestBuilder />} />
      <Route
        path="/json-mock-data-generator"
        element={<JsonMockDataGenerator />}
      />
      <Route path="/sql-formatter" element={<SqlFormatter />} />
      <Route path="/json-schema-generator" element={<JsonSchemaGenerator />} />
      <Route path="/openapi-viewer" element={<OpenApiViewer />} />
      <Route path="/css-to-scss" element={<CssToScssConverter />} />
      <Route path="/http-headers-analyzer" element={<HttpHeadersAnalyzer />} />
      <Route path="/html-to-jsx-converter" element={<HtmlToJsxPage />} />
      <Route path="/color-studio" element={<ColorStudioPage />} />
      <Route path="/dependency-analyzer" element={<DependencyAnalyzerPage />} />
    </Routes>
  );
}

export default App;
