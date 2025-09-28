/**
 * Profile Photo Capture Screen with Camera Integration
 * Supports both camera capture and gallery selection
 */

import { IconSymbol } from '@/components/ui/IconSymbol';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface ProfilePhotoProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export const ProfilePhotoScreen: React.FC<ProfilePhotoProps> = ({
  data,
  onUpdate,
  onNext,
  loading,
  setLoading,
}) => {
  const [photo, setPhoto] = useState<string | null>(data.profilePhoto || null);
  const [cameraVisible, setCameraVisible] = useState(false);

  const capturePhoto = async () => {
    setLoading(true);
    try {
      // Simulate photo capture
      const photoUri = 'https://via.placeholder.com/400x400.png?text=Profile+Photo';
      setPhoto(photoUri);
      onUpdate({ profilePhoto: photoUri });
      
      setCameraVisible(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to capture photo');
    } finally {
      setLoading(false);
    }
  };

  const selectFromGallery = async () => {
    setLoading(true);
    try {
      // Simulate image selection
      const photoUri = 'https://via.placeholder.com/400x400.png?text=Gallery+Image';
      setPhoto(photoUri);
      onUpdate({ profilePhoto: photoUri });
    } catch (error) {
      Alert.alert('Error', 'Failed to select image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const retakePhoto = () => {
    setPhoto(null);
    onUpdate({ profilePhoto: null });
  };

  const skipPhoto = () => {
    Alert.alert(
      'Skip Profile Photo',
      'You can add a profile photo later from your profile settings. Continue without photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Skip', 
          onPress: () => {
            onUpdate({ profilePhoto: null });
            onNext();
          }
        },
      ]
    );
  };

  const continueWithPhoto = () => {
    if (photo) {
      onNext();
    }
  };

  if (photo) {
    return (
      <View style={styles.container}>
        <View style={styles.previewContainer}>
          <Text style={styles.previewTitle}>
            Profile Photo Preview
          </Text>
          
          <View style={styles.imagePreview}>
            <Image source={{ uri: photo }} style={styles.profileImage} />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.3)']}
              style={styles.imageOverlay}
            >
              <TouchableOpacity
                style={styles.retakeButton}
                onPress={retakePhoto}
              >
                <IconSymbol name="camera.rotate.fill" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </LinearGradient>
          </View>
          
          <Text style={styles.previewText}>
            This photo will be used for your profile across the app
          </Text>
        </View>
        
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.retakeFullButton}
            onPress={retakePhoto}
          >
            <IconSymbol name="arrow.counterclockwise" size={20} color="#FFFFFF" />
            <Text style={styles.retakeFullText}>
              Retake Photo
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.continueButton}
            onPress={continueWithPhoto}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <Text style={styles.continueButtonText}>Continue</Text>
                <IconSymbol name="arrow.right" size={20} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.instructionContainer}>
        <IconSymbol name="person.crop.circle.fill" size={80} color="#10B981" />
        <Text style={styles.instructionTitle}>
          Add Profile Photo
        </Text>
        <Text style={styles.instructionText}>
          A profile photo helps others recognize you and builds trust in the farming community
        </Text>
      </View>

      <View style={styles.photoOptions}>
        <TouchableOpacity
          style={styles.photoOption}
          onPress={() => setCameraVisible(true)}
        >
          <LinearGradient
            colors={['#10B981', '#059669']}
            style={styles.optionGradient}
          >
            <IconSymbol name="camera.fill" size={32} color="#FFFFFF" />
          </LinearGradient>
          <Text style={styles.optionTitle}>
            Take Photo
          </Text>
          <Text style={styles.optionSubtitle}>
            Use camera to capture
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.photoOption}
          onPress={selectFromGallery}
        >
          <LinearGradient
            colors={['#3B82F6', '#2563EB']}
            style={styles.optionGradient}
          >
            <IconSymbol name="photo.fill" size={32} color="#FFFFFF" />
          </LinearGradient>
          <Text style={styles.optionTitle}>
            Choose from Gallery
          </Text>
          <Text style={styles.optionSubtitle}>
            Select existing photo
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.skipFullButton}
        onPress={skipPhoto}
      >
        <Text style={styles.skipFullText}>
          Skip for now
        </Text>
      </TouchableOpacity>

      {/* Camera Modal */}
      <Modal
        visible={cameraVisible}
        animationType="slide"
        presentationStyle="fullScreen"
      >
        <View style={styles.cameraContainer}>
          <Camera
            ref={ref => (camera = ref)}
            style={styles.camera}
          >
            <View style={styles.cameraOverlay}>
              {/* Header Controls */}
              <View style={styles.cameraHeader}>
                <TouchableOpacity
                  style={styles.cameraControl}
                  onPress={() => setCameraVisible(false)}
                >
                  <IconSymbol name="xmark" size={24} color="#FFFFFF" />
                </TouchableOpacity>
                
                <Text style={styles.cameraTitle}>Take Profile Photo</Text>
                
                <TouchableOpacity
                  style={styles.cameraControl}
                  onPress={() => setFlashMode(
                    flashMode === FlashMode.off ? FlashMode.on : FlashMode.off
                  )}
                >
                  <IconSymbol 
                    name={flashMode === FlashMode.off ? "bolt.slash.fill" : "bolt.fill"} 
                    size={24} 
                    color="#FFFFFF" 
                  />
                </TouchableOpacity>
              </View>

              {/* Center Guide */}
              <View style={styles.cameraGuide}>
                <View style={styles.faceGuide}>
                  <Text style={styles.guideText}>
                    Position your face in the circle
                  </Text>
                </View>
              </View>

              {/* Bottom Controls */}
              <View style={styles.cameraControls}>
                <TouchableOpacity
                  style={styles.flipButton}
                  onPress={() => setCameraType(
                    cameraType === CameraType.back ? CameraType.front : CameraType.back
                  )}
                >
                  <IconSymbol name="camera.rotate.fill" size={32} color="#FFFFFF" />
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.captureButton, isProcessing && styles.captureButtonDisabled]}
                  onPress={capturePhoto}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <ActivityIndicator color="#FFFFFF" size="large" />
                  ) : (
                    <View style={styles.captureButtonInner} />
                  )}
                </TouchableOpacity>
                
                <View style={styles.placeholder} />
              </View>
            </View>
          </Camera>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: Typography.fontSize.md,
  },
  permissionTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: Typography.fontSize.md,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xxxl,
    paddingHorizontal: Spacing.lg,
  },
  permissionButton: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: 12,
    marginBottom: Spacing.lg,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
  },
  skipButton: {
    paddingVertical: Spacing.md,
  },
  skipText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
  instructionContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  instructionTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  instructionText: {
    fontSize: Typography.fontSize.md,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: Spacing.md,
  },
  photoOptions: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.xxxl,
  },
  photoOption: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: 16,
    ...Shadows.md,
  },
  optionGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  optionTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
    marginBottom: Spacing.xs,
  },
  optionSubtitle: {
    fontSize: Typography.fontSize.sm,
    textAlign: 'center',
  },
  skipFullButton: {
    borderWidth: 1,
    paddingVertical: Spacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  skipFullText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
  previewContainer: {
    flex: 1,
    alignItems: 'center',
  },
  previewTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    marginBottom: Spacing.xl,
  },
  imagePreview: {
    position: 'relative',
    marginBottom: Spacing.lg,
  },
  profileImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#10B981',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    borderRadius: 20,
    overflow: 'hidden',
  },
  retakeButton: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewText: {
    fontSize: Typography.fontSize.sm,
    textAlign: 'center',
    paddingHorizontal: Spacing.lg,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  retakeFullButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderWidth: 1,
    borderRadius: 12,
    gap: Spacing.sm,
  },
  retakeFullText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
  continueButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: 12,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  cameraHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  cameraControl: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraTitle: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
  },
  cameraGuide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faceGuide: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  guideText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
    textAlign: 'center',
  },
  cameraControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  flipButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  captureButtonDisabled: {
    opacity: 0.6,
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#10B981',
  },
  placeholder: {
    width: 60,
  },
});

export default ProfilePhotoScreen;