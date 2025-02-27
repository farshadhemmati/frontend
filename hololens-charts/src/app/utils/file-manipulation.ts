export class FileManipulation {
  static checkFilesType(files: FileList, accept: string): boolean {
    const acceptedTypes = this.extractAcceptedTypes(accept);
    const fileTypes = this.extractFileTypes(files);
    const acceptSanitized = this.modifyAcceptedTypes(acceptedTypes);

    return fileTypes.every((type) =>
      acceptSanitized.some((e) => type.startsWith(e) || type.endsWith(e)),
    );
  }

  static extractAcceptedTypes(accept: string): string[] {
    return accept.split(',').map((type) => type.trim());
  }

  static extractFileTypes(files: FileList): string[] {
    return Array.from(files).map((file) =>
      file.type.length ? file.type : (file.name.split('.').pop() ?? ''),
    );
  }

  static modifyAcceptedTypes(acceptedTypes: string[]): string[] {
    return acceptedTypes.map((type) => type.replaceAll(/[*]|^\./g, ''));
  }
}
