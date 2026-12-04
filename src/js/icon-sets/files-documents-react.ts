import { createElement, forwardRef } from 'react';
import { PixelIcon, type PixelIconProps } from '../icons.js';

type NamedProps = Omit<PixelIconProps, 'name'>;
const named = (name: string, display: string) => {
  const C = forwardRef<SVGSVGElement, NamedProps>((props, ref) => createElement(PixelIcon, { ...props, name, ref }));
  C.displayName = display;
  return C;
};

// Named exports matching @carbon/icons-react component names (Files and documents).

export const Archive = named('archive', 'Archive');
export const Book = named('book', 'Book');
export const Catalog = named('catalog', 'Catalog');
export const CloudDownload = named('cloud-download', 'CloudDownload');
export const CloudUpload = named('cloud-upload', 'CloudUpload');
export const CopyFile = named('copy-file', 'CopyFile');
export const Csv = named('csv', 'Csv');
export const Document = named('document', 'Document');
export const DocumentAdd = named('document-add', 'DocumentAdd');
export const DocumentAttachment = named('document-attachment', 'DocumentAttachment');
export const DocumentBlank = named('document-blank', 'DocumentBlank');
export const DocumentComment = named('document-comment', 'DocumentComment');
export const DocumentDownload = named('document-download', 'DocumentDownload');
export const DocumentExport = named('document-export', 'DocumentExport');
export const DocumentImport = named('document-import', 'DocumentImport');
export const DocumentMultiple_01 = named('document-multiple-01', 'DocumentMultiple_01');
export const DocumentPdf = named('document-pdf', 'DocumentPdf');
export const DocumentProtected = named('document-protected', 'DocumentProtected');
export const DocumentSigned = named('document-signed', 'DocumentSigned');
export const DocumentSubtract = named('document-subtract', 'DocumentSubtract');
export const DocumentTasks = named('document-tasks', 'DocumentTasks');
export const DocumentUnknown = named('document-unknown', 'DocumentUnknown');
export const DocumentView = named('document-view', 'DocumentView');
export const Folder = named('folder', 'Folder');
export const FolderAdd = named('folder-add', 'FolderAdd');
export const FolderDetails = named('folder-details', 'FolderDetails');
export const FolderMoveTo = named('folder-move-to', 'FolderMoveTo');
export const FolderOff = named('folder-off', 'FolderOff');
export const FolderOpen = named('folder-open', 'FolderOpen');
export const FolderParent = named('folder-parent', 'FolderParent');
export const FolderShared = named('folder-shared', 'FolderShared');
export const FolderTree = named('folder-tree', 'FolderTree');
export const Folders = named('folders', 'Folders');
export const Image = named('image', 'Image');
export const ImageCopy = named('image-copy', 'ImageCopy');
export const ImportExport = named('import-export', 'ImportExport');
export const Json = named('json', 'Json');
export const Notebook = named('notebook', 'Notebook');
export const Pdf = named('pdf', 'Pdf');
export const Report = named('report', 'Report');
export const Template = named('template', 'Template');
export const Txt = named('txt', 'Txt');
export const Xls = named('xls', 'Xls');
export const Zip = named('zip', 'Zip');
