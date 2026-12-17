// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { exporterStatus } from '../../../controllers/validation/exporter';
import { generateClonedExporter } from './generate-cloned-exporter';

describe('generateClonedExporter', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('updates the updatedAt and status fields', () => {
    // Arrange
    const mockExporter = {
      updatedAt: 17090930940932,
      status: 'An exporter status',
      anotherField: 'anotherField',
    };

    // Act
    const result = generateClonedExporter(mockExporter);

    // Assert
    expect(result).toEqual({
      ...mockExporter,
      updatedAt: Date.now(),
      status: exporterStatus(mockExporter),
    });
  });
});
