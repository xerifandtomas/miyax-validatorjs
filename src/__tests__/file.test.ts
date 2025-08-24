import { validate } from '../validator.js';

// Mock File class for Node.js environment
class MockFile {
  name: string;
  size: number;
  type: string;

  constructor(name: string, size: number, type: string) {
    this.name = name;
    this.size = size;
    this.type = type;
  }
}

// Override global File for testing
(global as any).File = MockFile;

describe('File Validation Rules', () => {
  describe('file rule', () => {
    it('should pass for File instances', () => {
      const file = new MockFile('test.txt', 1024, 'text/plain');
      const result = validate({ upload: file }, { upload: 'file' });
      expect(result.valid).toBe(true);
    });

    it('should fail for non-File values', () => {
      const result = validate({ upload: 'not a file' }, { upload: 'file' });
      expect(result.valid).toBe(false);
      expect(result.errors[0].rule).toBe('file');
    });
  });

  describe('image rule', () => {
    it('should pass for image files', () => {
      const file = new MockFile('photo.jpg', 1024, 'image/jpeg');
      const result = validate({ upload: file }, { upload: 'image' });
      expect(result.valid).toBe(true);

      const file2 = new MockFile('photo.png', 1024, 'image/png');
      const result2 = validate({ upload: file2 }, { upload: 'image' });
      expect(result2.valid).toBe(true);
    });

    it('should fail for non-image files', () => {
      const file = new MockFile('document.pdf', 1024, 'application/pdf');
      const result = validate({ upload: file }, { upload: 'image' });
      expect(result.valid).toBe(false);
    });

    it('should fail for non-File values', () => {
      const result = validate({ upload: 'not a file' }, { upload: 'image' });
      expect(result.valid).toBe(false);
    });
  });

  describe('mimes rule', () => {
    it('should pass for allowed MIME types', () => {
      const file = new MockFile('document.pdf', 1024, 'application/pdf');
      const result = validate({ upload: file }, { upload: 'mimes:application/pdf,text/plain' });
      expect(result.valid).toBe(true);
    });

    it('should fail for disallowed MIME types', () => {
      const file = new MockFile('photo.jpg', 1024, 'image/jpeg');
      const result = validate({ upload: file }, { upload: 'mimes:application/pdf,text/plain' });
      expect(result.valid).toBe(false);
    });

    it('should fail for non-File values', () => {
      const result = validate({ upload: 'not a file' }, { upload: 'mimes:application/pdf' });
      expect(result.valid).toBe(false);
    });
  });

  describe('mimetypes rule', () => {
    it('should pass for exact MIME type matches', () => {
      const file = new MockFile('document.pdf', 1024, 'application/pdf');
      const result = validate({ upload: file }, { upload: 'mimetypes:application/pdf' });
      expect(result.valid).toBe(true);
    });

    it('should pass for wildcard MIME type matches', () => {
      const file = new MockFile('photo.jpg', 1024, 'image/jpeg');
      const result = validate({ upload: file }, { upload: 'mimetypes:image/*' });
      expect(result.valid).toBe(true);
    });

    it('should fail for non-matching MIME types', () => {
      const file = new MockFile('photo.jpg', 1024, 'image/jpeg');
      const result = validate({ upload: file }, { upload: 'mimetypes:application/*' });
      expect(result.valid).toBe(false);
    });
  });

  describe('extensions rule', () => {
    it('should pass for allowed extensions', () => {
      const file = new MockFile('document.pdf', 1024, 'application/pdf');
      const result = validate({ upload: file }, { upload: 'extensions:pdf,txt,jpg' });
      expect(result.valid).toBe(true);
    });

    it('should fail for disallowed extensions', () => {
      const file = new MockFile('script.exe', 1024, 'application/octet-stream');
      const result = validate({ upload: file }, { upload: 'extensions:pdf,txt,jpg' });
      expect(result.valid).toBe(false);
    });

    it('should be case insensitive', () => {
      const file = new MockFile('Document.PDF', 1024, 'application/pdf');
      const result = validate({ upload: file }, { upload: 'extensions:pdf,txt' });
      expect(result.valid).toBe(true);
    });
  });

  describe('dimensions rule', () => {
    it('should pass for image files (simplified implementation)', () => {
      const file = new MockFile('photo.jpg', 1024, 'image/jpeg');
      const result = validate({ upload: file }, { upload: 'dimensions:width=100,height=100' });
      expect(result.valid).toBe(true); // Our implementation returns true for images
    });

    it('should fail for non-image files', () => {
      const file = new MockFile('document.pdf', 1024, 'application/pdf');
      const result = validate({ upload: file }, { upload: 'dimensions:width=100' });
      expect(result.valid).toBe(false);
    });
  });

  describe('file size rules', () => {
    it('should validate max file size in KB', () => {
      const file = new MockFile('small.txt', 1024, 'text/plain'); // 1KB
      const result = validate({ upload: file }, { upload: 'file|max:2' }); // max 2KB
      expect(result.valid).toBe(true);

      const bigFile = new MockFile('big.txt', 3072, 'text/plain'); // 3KB
      const result2 = validate({ upload: bigFile }, { upload: 'file|max:2' }); // max 2KB
      expect(result2.valid).toBe(false);
    });

    it('should validate exact file size', () => {
      const file = new MockFile('test.txt', 1024, 'text/plain'); // 1KB
      const result = validate({ upload: file }, { upload: 'file|size:1' }); // exactly 1KB
      expect(result.valid).toBe(true);

      const result2 = validate({ upload: file }, { upload: 'file|size:2' }); // exactly 2KB
      expect(result2.valid).toBe(false);
    });

    it('should validate file size between range', () => {
      const file = new MockFile('test.txt', 2048, 'text/plain'); // 2KB
      const result = validate({ upload: file }, { upload: 'file|between:1,3' }); // between 1-3KB
      expect(result.valid).toBe(true);

      const result2 = validate({ upload: file }, { upload: 'file|between:3,5' }); // between 3-5KB
      expect(result2.valid).toBe(false);
    });
  });
});
