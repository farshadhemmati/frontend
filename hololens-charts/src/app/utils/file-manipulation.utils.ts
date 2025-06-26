export const checkFilesType = (files: FileList, accept: string): boolean => {
  const acceptedTypes = extractAcceptedTypes(accept);
  const fileTypes = extractFileTypes(files);
  const acceptSanitized = modifyAcceptedTypes(acceptedTypes);

  return fileTypes.every((type) =>
    acceptSanitized.some((e) => type.startsWith(e) || type.endsWith(e)),
  );
};

const extractAcceptedTypes = (accept: string): string[] => {
  return accept.split(',').map((type) => type.trim());
};

const extractFileTypes = (files: FileList): string[] => {
  return Array.from(files).map((file) =>
    file.type.length ? file.type : (file.name.split('.').pop() ?? ''),
  );
};

const modifyAcceptedTypes = (acceptedTypes: string[]): string[] => {
  return acceptedTypes.map((type) => type.replaceAll(/[*]|^\./g, ''));
};
